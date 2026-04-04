const refreshTokenService = require('../../services/auth/refresh.service')

module.exports = async (req, res, next) => {
    try {
        const tokenString = req.cookies.refresh_token

        const { token, refreshToken } = await refreshTokenService(tokenString)

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            domain: '.timoro.com.br',
            maxAge: 1000 * 60 * 15 // 15 minutes
        })

        res.cookie('refresh_token', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            domain: '.timoro.com.br',
            maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
        })

        return res.status(200).json({ message: 'Token refreshed' })
    } catch (err) {
        next(err)
    }
}
