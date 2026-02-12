const deletePlan = require('../../services/plan/delete.service')

module.exports = async (req, res, next) => {
    try{
        const id = req.params.id

        await deletePlan(id)

        return res.status(204).send()
    }catch(err){
        next(err)
    }
}