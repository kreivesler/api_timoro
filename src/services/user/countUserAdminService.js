const db = require('../../models')

module.exports = async function countUserAdminService() {
    const amount = await db.User.count({ where: { role: 'admin' }})

    return amount
}