const db = require('../../models')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const AppError = require('../../utils/error.utils')

module.exports = async function loginUser(email, password) {
    const user = await db.User.findOne({ where: { email }})

    if(!user){
        throw new AppError('Invalid credentials', 403)
    }

    if(user.status !== 'active'){
        throw new AppError('Access denied: User account is not active', 403)
    }

    const pepper = process.env.AUTH_PEPPER

    const valid = await bcrypt.compare(password + pepper, user.password)

    if(!valid){
        throw new AppError('Invalid credentials', 403)
    }

    const crypto = require('crypto')
    const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '15m' }
    )

    const refreshTokenString = crypto.randomBytes(40).toString('hex')
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7)

    await db.RefreshToken.create({
        user_id: user.id,
        token: refreshTokenString,
        expires_at: expiresAt
    })

    return { user, token, refreshToken: refreshTokenString }
}