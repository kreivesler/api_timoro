const updateJob = require('../../services/job/update.service')

module.exports = async (req, res, next) => {
    try{
        const id = req.validated.params.id
        const data = req.validated.body

        const job = await updateJob(id, data)

        return res.status(201).json(job)
    }catch(err){
        next(err)
    }
}