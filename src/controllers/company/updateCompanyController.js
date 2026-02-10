const updateCompanyService = require('../../services/company/updateCompanyService')

module.exports = async function updateCompanyController(req, res, next) {
    try{
        const id = req.params
        const data = req.body

        const company = await updateCompanyService(id, data)

        return res.status(201).json(company)
    }catch(err){
        next(err)
    }
}