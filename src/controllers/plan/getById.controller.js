const getPlanById = require('../../services/plan/getById.service')

module.exports = async (req, res, next) => {
    try{
        const id = req.params.id
        const plans = await getPlanById(id)

        return res.status(200).json(plans)
    } catch(err){
        next(err)
    }
}