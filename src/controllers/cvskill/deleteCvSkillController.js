const deleteCvSkillService = require('../../services/cvskill/deleteCvSkillService')

module.exports = async function deleteCvSkillController(req, res, next) {
    try{
        await deleteCvSkillService(req.params)

        return res.status(204).send()
    }catch(err){
        next(err)
    }
}