const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function updateUser(id, data) {
    const user = await db.User.findByPk(id)
    
    if(!user){
        throw new AppError('User not found', 404)
    }

    await user.update(data)
    
    return user
}