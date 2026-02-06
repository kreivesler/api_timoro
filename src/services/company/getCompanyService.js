const db = require('../../models')
const Company = db.Company

module.exports = async function getCompanyService(companyId) {
    const company = await Company.findByPk(companyId)

    if(!company){
        throw new Error('Company not exist')
    }

    return company
}