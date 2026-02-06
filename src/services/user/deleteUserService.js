const db = require('../../models')
const User = db.User


module.exports = async function deleteUserService(userId) {
    const user = await User.findByPk(userId)

    if(!user){
        throw new Error('User not exist')
    }

    await user.destroy()

    return true
}