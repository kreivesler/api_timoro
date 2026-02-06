const db = require('../../models')
const User = db.User

module.exports = async function createUserService(data) {
    const user = await User.create(data)
    if(!user){
        throw new Error('Error user not created')
    }
    return true
}