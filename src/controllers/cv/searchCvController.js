const searchCvService = require('../../services/cv/searchCvService')

module.exports = async function searchCvController(req, res, next) {
    try{
        const list = await searchCvService(req.query)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}