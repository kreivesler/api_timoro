const deleteExperienceService = require('../../services/experience/deleteExperienceService')

module.exports = async function deleteExperienceController(req, res, next) {
    try{
        await deleteExperienceService(req.params)

        return res.status(204).send()
    }catch(err){
        next(err)
    }
}