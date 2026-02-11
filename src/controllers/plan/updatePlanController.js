const updatePlanService = require('../../services/plan/updatePlanService')

module.exports = async function updatePlanController(req, res, next) {
    try{
        const result = await updatePlanService(req.params, req.body)

        return res.status(201).json(result)
    } catch (err){
        next(err)
    }
}