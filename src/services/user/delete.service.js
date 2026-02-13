const db = require('../../models')
const AppError = require('../../utils/error.utils')
const userCache = require('../../utils/cache/user.cache')

module.exports = async function deleteUser(userId) {
    const User = db.User
    const user = await User.findByPk(userId)

    if(!user){
        throw new AppError('User not exist', 404)
    }

    await user.destroy()
    await userCache.delete(userId)

    return true
}