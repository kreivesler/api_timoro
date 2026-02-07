const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function updateUserService(data) {
    const User = db.User
    const user = await User.update(data)
    if(!user){
        throw new AppError('User not updated', 400)
    }
    return true
}