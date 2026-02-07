const db = require('../../models')

module.exports = async function countCompanyService() {
    const amount = await db.Company.count()

    return amount
}