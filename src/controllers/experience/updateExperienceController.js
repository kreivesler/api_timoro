const updateExperienceService = require('../../services/experience/updateExperienceService')

module.exports = async function updateExperienceController(req, res, next) {
    try{
        const experience = await updateExperienceService(req.params, req.body)

        return res.status(201).json(experience)
    }catch(err){
        next(err)
    }
}