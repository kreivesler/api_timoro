const db = require('../../models')
const AppError = require('../../utils/error.utils')


module.exports = async function deleteUser(userId) {
    const User = db.User
    const user = await User.findByPk(userId)

    if(!user){
        throw new AppError('User not exist', 404)
    }

    await user.destroy()

    return true
}