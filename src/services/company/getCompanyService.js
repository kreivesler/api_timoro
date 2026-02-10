const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function getCompanyService(companyId) {
    const company = await db.Company.findByPk(companyId)

    if(!company){
        throw new AppError('Company not found', 404)
    }

    return company
}