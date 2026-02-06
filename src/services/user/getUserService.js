const db = require('../../models')
const User = db.User

module.exports = async function getUserService(userId) {
    const user = await User.findByPk(userId, {
        attributes: { exclude: ['password']}
    })

    if(!user){
        throw new Error('User not found')
    }

    return user
}