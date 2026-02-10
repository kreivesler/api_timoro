const listPlanService = require('../../services/plan/listPlanService')

module.exports = async function listPlanController(req, res, next) {
    try{
        const page = req.params

        const plans = await listPlanService(page)

        return res.status(200).json(plans)
    }catch(err){
        next(err)
    }
}