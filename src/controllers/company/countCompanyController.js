const countCompanyService = require('../../services/company/countCompanyService')

module.exports = async function countCompanyController(req, res, next) {
    try{
        const amount =  await countCompanyService()

        return res.status(200).json(amount)
    }catch(err){
        next(err)
    }
}