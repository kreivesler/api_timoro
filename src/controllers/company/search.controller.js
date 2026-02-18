const searchCompany = require('../../services/company/search.service')

module.exports = async (req, res, next) => {
    try{
        const filters = req.validated.query
        const list = await searchCompany(filters)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}