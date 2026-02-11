const updateSkillService = require('../../services/skill/updateSkillService')

module.exports = async function updateSkillController(req, res, next) {
    try{
        const skill = await updateSkillService(req.params, req.body)

        return res.status(201).json(skill)
    }catch(err){
        next(err)
    }
}