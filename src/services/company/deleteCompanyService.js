const db = require('../../models')
const Company = db.Company

module.exports = async function deleteCompanyService(companyId) {
    const company = await Company.findByPk(companyId)

    if(!company){
        throw new Error('Company not found')
    }

    await company.destroy()

    return true
}