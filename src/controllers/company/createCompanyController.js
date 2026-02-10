const createCompanyService = require('../../services/company/createCompanyService')

module.exports = async function createCompanyController(req, res, next) {
    try{
        const company = await createCompanyService(req.body)

        return res.status(201).json(company)
    }catch(err){
        next(err)
    }
}