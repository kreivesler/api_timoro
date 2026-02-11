const searchCv = require('../../services/cv/search.service')

module.exports = async (req, res, next) => {
    try{
        const list = await searchCv(req.query)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}