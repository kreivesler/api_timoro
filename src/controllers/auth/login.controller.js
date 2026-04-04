const loginUser = require('../../services/auth/login.service')

module.exports = async (req, res, next) => {
    try{
        const { email, password } = req.validated.body

        const { user, token, refreshToken } = await loginUser(email, password)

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

        return res.status(200).json({
            user: {
                id: user.id,
                email: user.email
            },
            message: 'Logged in'
        })
    } catch (err){
        next(err)
    }
}