const updateCvService = require('../../services/cv/updateCvService')

module.exports = async function updateCvController(req, res, next) {
    try{
        const cv = await updateCvService(req.params, req.body)

        return res.status(201).json(cv)
    }catch(err){
        next(err)
    }
}