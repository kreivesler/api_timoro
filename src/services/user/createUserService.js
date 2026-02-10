const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function createUserService(data) {
    const User = db.User
    const user = await User.create(data)
    if(!user){
        throw new AppError('Error user not created', 400)
    }
    return user
}