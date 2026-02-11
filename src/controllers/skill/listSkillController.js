const listSkillService = require('../../services/skill/listSkillService')

module.exports = async function listSkillController(req, res, next) {
    try{
        const list = await listSkillService(req.params)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}