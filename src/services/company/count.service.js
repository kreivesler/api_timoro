const db = require('../../models')

module.exports = async function countCompany() {
    return await db.Company.count()
}