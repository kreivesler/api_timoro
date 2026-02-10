const updateJobService = require('../../services/job/updateJobService')

module.exports = async function updateJobController(req, res, next) {
    try{
        const id = req.params
        const data = req.body

        const job = await updateJobService(id, data)

        return res.status(201).json(job)
    }catch(err){
        next(err)
    }
}