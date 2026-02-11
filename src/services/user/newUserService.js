const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function newUserService(data) {
    const user = await db.User.create(data)
    if(!user){
        throw new AppError('User not created', 400)
    }
    return user
}