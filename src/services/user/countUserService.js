const db = require('../../models')

module.exports = async function countUserService() {
    const amount = await db.User.count({ where: { role: 'user'}})

    return amount
}