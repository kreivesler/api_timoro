const db = require('../../models');
const AppError = require('../../utils/error.utils');
const { validateCompanyCnpj } = require('../../services/ai/gemini.service');

module.exports = async (req, res, next) => {
    try {
        const userId = req.user.id;

        const company = await db.Company.findOne({ where: { user_id: userId } });
        if (!company) throw new AppError('Empresa não encontrada para este usuário.', 404);

        if (company.description && company.description.includes('[CNPJ VERIFICADO]')) {
            return res.status(400).json({ message: "CNPJ da empresa já foi verificado via KYC em etapa anterior." });
        }

        const files = req.files;
        if (!files || !files.cnpjDoc) {
            throw new AppError('Por favor, faça o upload da imagem do Cartão CNPJ ou Contrato Social.', 400);
        }

        const documentFile = files.cnpjDoc[0];

        // Send to Gemini Vision
        const kycResult = await validateCompanyCnpj(
            documentFile.buffer, documentFile.mimetype,
            company.cnpj
        );

        console.log(`[KYC CNPJ Company ${company.id}] GenAI Response:`, kycResult);

        if (kycResult.is_frauded_or_manipulated || !kycResult.cnpj_match) {
            return res.status(400).json({
                success: false,
                reason: kycResult.reason || "Não foi possível validar o documento enviado. Pode haver indícios de manipulação ou o CNPJ não confere."
            });
        }

        // Aprovado
        company.description = (company.description || '') + ' [CNPJ VERIFICADO]';
        await company.save();

        return res.status(200).json({
            success: true,
            message: "Documento oficial auditado com sucesso! Empresa verificada."
        });

    } catch (err) {
        next(err);
    }
};
