const db = require('../../models');
const AppError = require('../../utils/error.utils');
const { validateKYCIdentity } = require('../../services/ai/gemini.service');

module.exports = async (req, res, next) => {
    try {
        const userId = req.user.id;

        const user = await db.User.findByPk(userId);
        if (!user) throw new AppError('Usuário não encontrado.', 404);

        if (user.kyc_status === 'verified') {
            return res.status(400).json({ message: "Usuário já verificado via KYC." });
        }

        const files = req.files;
        if (!files || !files.document || !files.selfie) {
            throw new AppError('Por favor, forneça a captura do Documento e da Selfie.', 400);
        }

        const documentFile = files.document[0];
        const selfieFile = files.selfie[0];

        // Ensure they are images
        if (!documentFile.mimetype.startsWith('image/') || !selfieFile.mimetype.startsWith('image/')) {
            throw new AppError('Os arquivos devem ser imagens.', 400);
        }

        // Send to Gemini Vision
        const kycResult = await validateKYCIdentity(
            documentFile.buffer, documentFile.mimetype,
            selfieFile.buffer, selfieFile.mimetype
        );

        console.log(`[KYC User ${userId}] GenAI Response:`, kycResult);

        if (kycResult.is_frauded_or_manipulated || !kycResult.face_match || !kycResult.is_over_18) {
            
            // Reprovado
            await user.update({
                kyc_status: 'rejected'
            });

            return res.status(400).json({
                success: false,
                kyc_status: 'rejected',
                reason: kycResult.reason || "Não foi possível validar as fotos enviadas ou há indícios de manipulação."
            });
        }

        // Aprovado
        const updateData = {
            kyc_status: 'verified',
            verified_at: new Date()
        };

        if (kycResult.cpf) updateData.cpf = kycResult.cpf.replace(/\\D/g, '');
        if (kycResult.birth_date) updateData.birth_date = kycResult.birth_date;

        await user.update(updateData);

        return res.status(200).json({
            success: true,
            kyc_status: 'verified',
            message: "Identidade validada com sucesso! Bem-vindo à Timoro."
        });

    } catch (err) {
        next(err);
    }
};
