const searchPublicCompanyService = require('../../services/company/searchPublicCompanyService')

module.exports = async function searchPublicCompanyController(req, res, next) {
    try{
        const list = await searchPublicCompanyService(req.query)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}