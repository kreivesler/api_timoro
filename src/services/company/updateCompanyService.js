const db = require('../../models')
const AppError = require('../../utils/appError')
const Company = db.Company

module.exports = async function updateCompanyService(data) {
    const company = await Company.update(data)

    if(!company){
        throw new AppError('Company not updated', 400)
    }

    return true
}