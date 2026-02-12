const updateSkill = require('../../services/skill/update.service')

module.exports = async (req, res, next) => {
    try{
        const skill = await updateSkill(req.params.id, req.body)

        return res.status(201).json(skill)
    }catch(err){
        next(err)
    }
}