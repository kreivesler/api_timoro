const db = require('../../models')

module.exports = async function countPerUserAdminService() {
    const amount = await db.User.count({ where: { role: 'admin' }})

    return amount
}