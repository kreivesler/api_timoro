const getSkillService = require('../../services/skill/getSkillService')

module.exports = async function getSkillController(req, res, next) {
    try{
        const skill = await getSkillService(req.params)

        return res.status(200).json(skill)
    }catch(err){
        next(err)
    }
}