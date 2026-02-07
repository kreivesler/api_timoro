const db = require('../../models')
const AppError = require('../../utils/appError')
const User = db.User

module.exports = async function createUserService(data) {
    const user = await User.create(data)
    if(!user){
        throw new AppError('Error user not created', 400)
    }
    return true
}