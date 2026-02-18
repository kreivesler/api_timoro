const searchCv = require('../../services/cv/search.service')

module.exports = async (req, res, next) => {
    try{
        const filters = req.validated.query
        const list = await searchCv(filters)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}