const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function createCompanyService(data) {
    const company = await db.Company.create(data)

    if(!company){
        throw new AppError('Company not created', 400)
    }

    return company
}