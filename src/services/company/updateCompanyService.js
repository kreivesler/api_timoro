const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function updateCompanyService(data) {
    const Company = db.Company
    const company = await Company.update(data)

    if(!company){
        throw new AppError('Company not updated', 400)
    }

    return company
}