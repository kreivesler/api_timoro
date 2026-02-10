const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function createCompanyService(data) {
    const Company = db.Company
    const company = await Company.create(data)

    if(!company){
        throw new AppError('Company not created', 400)
    }

    return company
}