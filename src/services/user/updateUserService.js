const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function updateUserService(id, data) {
    const user = db.User.findByPk(id)
    
    if(!user){
        throw new AppError('User not found', 404)
    }

    await user.update(data)
    
    return user
}