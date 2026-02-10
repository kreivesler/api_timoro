const deletePlanService = require('../../services/plan/deletePlanService')

module.exports = async function deletePlanController(req, res, next) {
    try{
        const id = req.params

        await deletePlanService(id)

        return res.status(204).send()
    }catch(err){
        next(err)
    }
}