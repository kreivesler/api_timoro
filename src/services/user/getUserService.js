const db = require('../../models')
const AppError = require('../../utils/appError')
const User = db.User

module.exports = async function getUserService(userId) {
    const user = await User.findByPk(userId, {
        attributes: { exclude: ['password']}
    })

    if(!user){
        throw new AppError('User not found', 404)
    }

    return user
}