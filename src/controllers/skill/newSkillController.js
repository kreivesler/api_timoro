const newSkillService = require('../../services/skill/newSkillService')

module.exports = async function newSkillController(req, res, next) {
    try{
        const skill = await newSkillService(req.body)

        return res.status(201).json(skill)
    }catch(err){
        next(err)
    }
}