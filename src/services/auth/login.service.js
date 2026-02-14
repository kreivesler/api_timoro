const db = require('../../models')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const AppError = require('../../utils/error.utils')

module.exports = async function loginUser(email, password) {
    const user = await db.User.findOne({ where: { email }})

    if(!user){
        throw new AppError('Invalid credentials', 403)
    }

    const pepper = process.env.AUTH_PEPPER

    const valid = await bcrypt.compare(password + pepper, user.password)

    if(!valid){
        throw new AppError('Invalid credentials', 403)
    }

    const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES || '7d' }
    )

    return { user, token }
}