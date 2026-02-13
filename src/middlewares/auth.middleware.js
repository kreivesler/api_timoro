const db = require('../models')
const jwt = require('jsonwebtoken')
const AppError = require('../utils/error.utils')

module.exports = async function authMiddleware(req, res, next){
    const authHeader = req.headers.authorization

    if(!authHeader) throw new AppError('Token not provided', 401)

    const [, token] = authHeader.split(' ')

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await db.User.findByPk(decoded.id)

        if(!user) throw new AppError('User not found', 404)

        req.user = user

        return next()
    }catch(err){
        throw new AppError('Invalid token', 401)
    }
}