const deleteSkill = require('../../services/skill/delete.service')

module.exports = async (req, res, next) => {
    try{
        await deleteSkill(req.params.id)

        return res.status(204).send()
    }catch(err){
        next(err)
    }
}