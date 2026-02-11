const newExperienceService = require('../../services/experience/newExperienceService')

module.exports = async function newExperienceController(req, res, next) {
    try{
        const experience = await newExperienceService(req.body)

        return res.status(201).json(experience)
    }catch(err){
        next(err)
    }
}