const db = require('../../models')

module.exports = async function countPerUserCompanyService() {
    const amount = await db.User.count({ where: { role: 'company'}})

    return amount
}