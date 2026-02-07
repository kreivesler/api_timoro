const db = require('../../models')

module.exports = async function countUserPerCompanyService() {
    const amount = await db.User.count({ where: { role: 'company'}})

    return amount
}