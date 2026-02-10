const getPlanService = require('../../services/plan/getPlanService')

module.exports = async function getPlanController(req, res, next) {
    try{
        const id = req.params
        const plans = await getPlanService(id)

        return res.status(200).json(plans)
    } catch(err){
        next(err)
    }
}