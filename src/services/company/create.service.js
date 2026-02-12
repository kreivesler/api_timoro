const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function createCompany(data) {
    const company = await db.Company.create(data)

    if(!company){
        throw new AppError('Company not created', 400)
    }

    return company
}