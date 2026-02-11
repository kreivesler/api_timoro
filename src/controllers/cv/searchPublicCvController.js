const searchPublicCvService = require('../../services/cv/searchPublicCvService')

module.exports = async function searchPublicCvController(req, res, next) {
    try{
        const list = await searchPublicCvService(req.query)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}