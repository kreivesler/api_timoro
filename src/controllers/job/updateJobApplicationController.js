const updateJobApplicationService = require('../../services/job/updateJobApplicationService')

module.exports = async function updateJobApplicationController(req, res, next) {
    try{
        const id = req.params
        const amount = req.body
        const amountApplication = await updateJobApplicationService(id, amount)

        return res.status(201).json(amountApplication)
    }catch(err){
        next(err)
    }
}