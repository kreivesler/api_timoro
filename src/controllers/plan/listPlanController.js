const listPlanService = require('../../services/plan/listPlanService')

module.exports = async function listPlanController(req, res, next) {
    try{
        const plans = await listPlanService(req.params)

        return res.status(200).json(plans)
    }catch(err){
        next(err)
    }
}