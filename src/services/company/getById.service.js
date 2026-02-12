const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function getCompanyById(companyId) {
    const company = await db.Company.findByPk(companyId)

    if(!company){
        throw new AppError('Company not found', 404)
    }

    return company
}