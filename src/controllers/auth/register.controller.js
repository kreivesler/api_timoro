const createUser = require('../../services/user/create.service')
const loginUser = require('../../services/auth/login.service')

module.exports = async (req, res, next) => {
    try {
        const data = req.validated.body
        
        // Exigência do Banco de Dados para Compliance
        data.accepted_terms_at = new Date()

        // Insere o Usuário Base no Banco
        const user = await createUser(data)

        // Automaticamente gera a sessão de Logon para fluidez da plataforma
        const { token, refreshToken } = await loginUser(data.email, data.password)

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            domain: '.timoro.com.br',
            maxAge: 1000 * 60 * 15 // 15 minutos
        })

        res.cookie('refresh_token', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            domain: '.timoro.com.br',
            maxAge: 1000 * 60 * 60 * 24 * 7 // 7 dias
        })

        return res.status(201).json({
            user: {
                id: user.id,
                email: user.email,
                user_type: user.user_type,
                name: user.name
            },
            message: 'Registered successfully'
        })
    } catch (err) {
        next(err)
    }
}
