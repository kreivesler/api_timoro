const searchCompanyService = require('../../services/company/searchCompanyService')

module.exports = async function searchCompanyController(req, res, next) {
    try{
        const list = await searchCompanyService(req.query)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}