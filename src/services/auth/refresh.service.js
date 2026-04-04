const db = require('../../models')
const jwt = require('jsonwebtoken')
const AppError = require('../../utils/error.utils')
const crypto = require('crypto')
const { Op } = require('sequelize')

module.exports = async function refreshTokenService(tokenString) {
    if (!tokenString) {
        throw new AppError('Refresh token required', 401)
    }

    const refreshToken = await db.RefreshToken.findOne({
        where: { token: tokenString },
        include: [{ model: db.User }]
    })

    if (!refreshToken) {
        throw new AppError('Invalid refresh token', 403)
    }

    if (refreshToken.expires_at < new Date()) {
        await refreshToken.destroy()
        throw new AppError('Refresh token expired', 403)
    }

    const user = refreshToken.User

    if (!user || user.status !== 'active') {
        throw new AppError('User not active', 403)
    }

    // Revoke old token
    await refreshToken.destroy()

    // Generate new Access Token
    const payload = { id: user.id, role: user.role || user.user_type }
    const newAccessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '15m' })

    // Generate new Refresh Token
    const newRefreshTokenString = crypto.randomBytes(40).toString('hex')
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7)

    await db.RefreshToken.create({
        user_id: user.id,
        token: newRefreshTokenString,
        expires_at: expiresAt
    })

    return { token: newAccessToken, refreshToken: newRefreshTokenString }
}
