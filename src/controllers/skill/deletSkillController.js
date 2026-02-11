const deleteSkillService = require('../../services/skill/deleteSkillService')

module.exports = async function deleteSkillController(req, res, next) {
    try{
        await deleteSkillService(req.params)

        return res.status(204).send()
    }catch(err){
        next(err)
    }
}