const createSkillService = require('../../services/skill/createSkillService')

module.exports = async function createSkillController(req, res, next) {
    try{
        const skill = await createSkillService(req.body)

        return res.status(201).json(skill)
    }catch(err){
        next(err)
    }
}