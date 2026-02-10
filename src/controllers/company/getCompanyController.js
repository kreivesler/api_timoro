const getCompanyService = require('../../services/company/getCompanyService')

module.exports = async function getCompanyController(req, res, next) {
    try{
        const id = req.params
        const company = await getCompanyService(id)

        return res.status(200).json(company)
    }catch(err){
        next(err)
    }
}