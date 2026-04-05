module.exports = async (req, res, next) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: 'Não autenticado' });
        }

        // O middleware de 'auth' do backend geralmente pendura { id, ... } no req.user
        // Devolvemos as propriedades limpas que o Frontend Pinia state precisará
        return res.status(200).json({
            id: req.user.id,
            name: req.user.name,
            email: req.user.email,
            user_type: req.user.user_type,
            kyc_status: req.user.kyc_status,
            is_premium: req.user.is_premium
        });
    } catch (err) {
        next(err);
    }
};
