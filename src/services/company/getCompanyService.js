const db = require('../../models')
const AppError = require('../../utils/appError')
const Company = db.Company

module.exports = async function getCompanyService(companyId) {
    const company = await Company.findByPk(companyId)

    if(!company){
        throw new AppError('Company not exist', 404)
    }

    return company
}