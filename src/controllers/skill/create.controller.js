const createSkill = require('../../services/skill/create.service')

module.exports = async (req, res, next) => {
    try{
        const skill = await createSkill(req.body)

        return res.status(201).json(skill)
    }catch(err){
        next(err)
    }
}