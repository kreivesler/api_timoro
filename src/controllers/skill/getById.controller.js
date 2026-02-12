const getSkillById = require('../../services/skill/getById.service')

module.exports = async (req, res, next) => {
    try{
        const skill = await getSkillById(req.params.id)

        return res.status(200).json(skill)
    }catch(err){
        next(err)
    }
}