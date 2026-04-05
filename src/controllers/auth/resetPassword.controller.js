const db = require('../../models');
const jwt = require('jsonwebtoken');
const AppError = require('../../utils/error.utils');

module.exports = async (req, res, next) => {
    try {
        const { token, newPassword } = req.validated.body;
        
        // Recebe da query ou param no seu cenário, mas vamos assumir que o decode() ajuda a extrair o ID
        const decodedPayload = jwt.decode(token);
        if (!decodedPayload || !decodedPayload.id) {
            throw new AppError('Token malformado ou inválido.', 400);
        }

        // 1. Acha o usuário pelo ID carimbado
        const user = await db.User.findByPk(decodedPayload.id);
        if (!user) {
            throw new AppError('Usuário não encontrado.', 404);
        }

        // 2. Verifica a assinatura criptográfica original
        const secret = process.env.JWT_SECRET + user.password;
        try {
            jwt.verify(token, secret);
        } catch (error) {
            throw new AppError('Token expirado ou já utilizado.', 401);
        }

        // 3. Atualiza a senha. (O User.beforeUpdate(hash) lá do model vai interceptar automaticamente!)
        user.password = newPassword;
        await user.save();

        return res.status(200).json({ message: 'Senha redefinida com sucesso! Você já pode fazer login.' });
    } catch (error) {
        next(error);
    }
};
