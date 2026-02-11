const createJob = require('../../services/job/create.service')

module.exports = async (req, res, next) => {
    try{
        const job = await createJob(req.body)

        return res.status(201).json(job)
    }catch(err){
        next(err)
    }
}