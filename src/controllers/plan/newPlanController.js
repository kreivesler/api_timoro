const newPlanService = require('../../services/plan/newPlanService')

module.exports = async function newPlanController(req, res, next) {
    try{
        const plan = await newPlanService(req.body)

        return res.status(201).json({ message: 'New plan created successfully.', plan: plan})
    } catch(err){
        next(err)
    }
}