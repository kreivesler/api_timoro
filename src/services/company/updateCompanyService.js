const db = require('../../models')
const Company = db.Company

module.exports = async function updateCompanyService(data) {
    const company = await Company.update(data)

    if(!company){
        throw new Error('Company not updated')
    }

    return true
}