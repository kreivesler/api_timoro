const updatePlan = require('../../services/plan/update.service')

module.exports = async (req, res, next) => {
    try{
        const result = await updatePlan(req.params.id, req.body)

        return res.status(201).json(result)
    } catch (err){
        next(err)
    }
}