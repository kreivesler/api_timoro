const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function updateCompany(id, data) {

    const company = await db.Company.findByPk(id)

    if(!company){
        throw new AppError('Company not found', 404)
    }

    await company.update(data)
    
    return company
}