const newCompanyService = require('../../services/company/newCompanyService')

module.exports = async function newCompanyController(req, res, next) {
    try{
        const company = await newCompanyService(req.body)

        return res.status(201).json(company)
    }catch(err){
        next(err)
    }
}