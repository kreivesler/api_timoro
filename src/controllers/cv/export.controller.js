const db = require('../../models');
const AppError = require('../../utils/error.utils');
const { buildPDF } = require('../../utils/pdfGenerator.utils');

module.exports = async (req, res, next) => {
    try {
        const { id } = req.params; // ID do CV

        // Buscar CV com todas as associações preenchidas
        const cv = await db.Cv.findByPk(id, {
            include: [
                { 
                    model: db.User, 
                    attributes: ['name', 'email', 'phone_number'] 
                },
                { 
                    model: db.Experience 
                },
                { 
                    model: db.CvSkill,
                    include: [{ model: db.Skill, attributes: ['name'] }]
                }
            ]
        });

        if (!cv) {
            throw new AppError('Currículo não encontrado', 404);
        }

        const userName = cv.User?.name ? cv.User.name.replace(/\s+/g, '_') : 'Desconhecido';
        const filename = `CV_${userName}_TimoroTalent.pdf`;

        // Configurar Headers obrigatórios para Download
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

        // Desenhar e enviar o arquivo HTTP via Stream
        buildPDF(cv, res);

    } catch (err) {
        next(err);
    }
}
