const getCvService = require('../../services/cv/getCvService')

module.exports = async function getCvController(req, res, next) {
    try{
        const cv = await getCvService(req.params)

        return res.status(200).json(cv)
    }catch(err){
        next(err)
    }
}