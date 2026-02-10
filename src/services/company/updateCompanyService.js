const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function updateCompanyService(id, data) {

    const company = await db.Company.findByPk(id)

    if(!company){
        throw new AppError('Company not found', 404)
    }

    await company.update(data)
    
    return company
}