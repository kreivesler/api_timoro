const createPlanService = require('../services/plan/createPlanService')

module.exports = async function createPlanController(req, res) {
    try{
        const data = req.body.data

        const plan = await createPlanService(data)

        return res.status(201).json({ message: 'New plan created successfully.', plan: plan})
    } catch(err){
        return res.status(err.statusCode || 500).json({ message: err.message || 'Internal server error'})
    }
}