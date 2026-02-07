const db = require('../../models')
const AppError = require('../../utils/appError')
const User = db.User


module.exports = async function deleteUserService(userId) {
    const user = await User.findByPk(userId)

    if(!user){
        throw new AppError('User not exist', 404)
    }

    await user.destroy()

    return true
}