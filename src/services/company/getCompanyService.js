const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function getCompanyService(companyId) {
    const Company = db.Company
    const company = await Company.findByPk(companyId)

    if(!company){
        throw new AppError('Company not exist', 404)
    }

    return company
}