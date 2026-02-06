const db = require('../../models')
const User = db.User

module.exports = async function updateUserService(data) {
    const user = await User.update(data)
    if(!user){
        throw new Error('User not updated')
    }
    return true
}