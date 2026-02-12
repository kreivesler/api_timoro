const listPlan = require('../../services/plan/list.service')

module.exports = async (req, res, next) => {
    try{
        const plans = await listPlan(req.params.page)

        return res.status(200).json(plans)
    }catch(err){
        next(err)
    }
}