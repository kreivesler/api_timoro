const deleteCvSkill = require('../../services/cvskill/delete.service')

module.exports = async (req, res, next) => {
    try{
        await deleteCvSkill(req.params)

        return res.status(204).send()
    }catch(err){
        next(err)
    }
}