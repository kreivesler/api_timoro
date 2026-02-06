const db = require('../../models')
const Company = db.Company

module.exports = async function createCompanyService(data) {
    const company = await Company.create(data)

    if(!company){
        throw new Error('Company not created')
    }

    return true
}