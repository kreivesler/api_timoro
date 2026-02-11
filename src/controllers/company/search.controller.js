const searchCompany = require('../../services/company/search.service')

module.exports = async (req, res, next) => {
    try{
        const list = await searchCompany(req.query)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}