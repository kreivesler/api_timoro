const createPlan = require('../../services/plan/create.service')

module.exports = async (req, res, next) => {
    try{
        const plan = await createPlan(req.body)

        return res.status(201).json({ message: 'New plan created successfully.', plan: plan})
    } catch(err){
        next(err)
    }
}