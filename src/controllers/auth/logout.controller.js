module.exports = async (req, res, next) => {
    try {
        // Zera os cookies limpando o Access Token
        res.cookie('token', '', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            domain: '.timoro.com.br',
            maxAge: 0 // expira imediatamente
        });

        // Limpa o Refresh Token
        res.cookie('refresh_token', '', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            domain: '.timoro.com.br',
            maxAge: 0
        });

        return res.status(200).json({ message: 'Logout successfully' });
    } catch (err) {
        next(err);
    }
};
