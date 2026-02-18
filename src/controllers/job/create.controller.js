const createJob = require('../../services/job/create.service')

module.exports = async (req, res, next) => {
    try{
        const data = req.validated.body
        const job = await createJob(data)

        return res.status(201).json(job)
    }catch(err){
        next(err)
    }
}