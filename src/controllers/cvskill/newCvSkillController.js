const newCvSkillService = require('../../services/cvskill/newCvSkillService')

module.exports = async function newCvSkillController(req, res, next) {
    try{
        const cvSkill = await newCvSkillService(req.body)

        return res.status(201).json(cvSkill)
    }catch(err){
        next(err)
    }
}