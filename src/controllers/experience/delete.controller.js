const deleteExperience = require('../../services/experience/delete.service')

module.exports = async (req, res, next) => {
    try{
        await deleteExperience(req.params.id)

        return res.status(204).send()
    }catch(err){
        next(err)
    }
}