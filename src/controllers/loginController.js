const { use } = require('react')
const loginService = require('../services/auth/loginService')

module.exports = async (req, res) => {
    try{
        const { email, password } = req.body

        const { user, token } = await loginService(email, password)

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            domain: '.timoro.com.br',
            maxAge: 1000 * 60 * 60 * 24 * 7
        })

        res.status(200).json({
            user: {
                id: user.id,
                email: user.email
            }
        })
    } catch (err){
        res.status(401).json({ error: err.message })
    }
}