const db = require('../../models')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { where } = require('sequelize')

module.exports = async function loginService(email, password) {
    const user = await db.User.findOne({ where: { email }})

    if(!user){
        throw new Error('Invalid credentials')
    }

    const valid = await bcrypt.compare(password, user.password)

    if(!valid){
        throw new Error('Invalid credentials')
    }

    const token = jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES || '7d' }
    )

    return { user, token }
}