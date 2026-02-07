const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function deleteCompanyService(companyId) {
    const Company = db.Company
    const company = await Company.findByPk(companyId)

    if(!company){
        throw new AppError('Company not found', 404)
    }

    await company.destroy()

    return true
}