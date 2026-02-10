const createJobService = require('../../services/job/createJobService')

module.exports = async function createJobController(req, res, next) {
    try{
        const job = await createJobService(req.body)

        return res.status(201).json(job)
    }catch(err){
        next(err)
    }
}