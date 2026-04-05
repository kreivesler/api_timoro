const db = require('../../models');
const jwt = require('jsonwebtoken');
const mailService = require('../../services/mail.service');
const AppError = require('../../utils/error.utils');

module.exports = async (req, res, next) => {
    try {
        const { email } = req.validated.body;

        // 1. Busca usuário
        const user = await db.User.findOne({ where: { email } });
        if (!user) {
            // Em conformidade de segurança, nunca revelamos se o e-mail existe
            return res.status(200).json({ message: 'Se o e-mail existir, você receberá um link em breve.' });
        }

        // 2. Gera Token Criptográfico Temporário com amarração na senha atual
        // Isso previne que o token seja usado 2x após a senha ser redefinida.
        const secret = process.env.JWT_SECRET + user.password;
        const payload = { id: user.id, email: user.email };
        const token = jwt.sign(payload, secret, { expiresIn: '15m' });

        // 3. Monta URL de recuperação para o front-end
        const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3001';
        const link = `${frontendUrl}/reset-password?token=${token}&id=${user.id}`;

        // 4. Dispara e-mail
        await mailService.sendResetPasswordEmail(user.email, user.name, link);

        return res.status(200).json({ message: 'Se o e-mail existir, você receberá um link em breve.' });
    } catch (error) {
        next(error);
    }
};
