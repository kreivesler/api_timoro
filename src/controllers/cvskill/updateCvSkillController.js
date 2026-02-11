const updateCvSkillService = require('../../services/cvskill/updateCvSkillService')

module.exports = async function updateCvSkillController(req, res, next) {
    try{
        const cvSkill = await updateCvSkillService(req.params, req.body)

        return res.status(201).json(cvSkill)
    }catch(err){
        next(err)
    }
}