const getExperiencesService = require('../../services/experience/getExperiencesService')

module.exports = async function getExperiencesController(req, res, next) {
    try{
        const list = await getExperiencesService(req.params)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}