const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function getUserById(userId) {
    const user = await db.User.findByPk(userId, {
        attributes: { exclude: ['password']}
    })

    if(!user){
        throw new AppError('User not found', 404)
    }

    return user
}