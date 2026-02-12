const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function createUser(data) {
    const user = await db.User.create(data)
    if(!user){
        throw new AppError('User not created', 400)
    }
    return user
}