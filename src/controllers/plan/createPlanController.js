const createPlanService = require('../../services/plan/createPlanService')

module.exports = async function createPlanController(req, res, next) {
    try{
        const plan = await createPlanService(req.body)

        return res.status(201).json({ message: 'New plan created successfully.', plan: plan})
    } catch(err){
        next(err)
    }
}