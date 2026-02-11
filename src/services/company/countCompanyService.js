const db = require('../../models')

module.exports = async function countCompanyService() {
    return await db.Company.count()
}