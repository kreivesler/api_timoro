const db = require('../../models')
const AppError = require('../../utils/appError')
const Company = db.Company

module.exports = async function createCompanyService(data) {
    const company = await Company.create(data)

    if(!company){
        throw new AppError('Company not created', 400)
    }

    return true
}