const newJobService = require('../../services/job/newJobService')

module.exports = async function newJobController(req, res, next) {
    try{
        const job = await newJobService(req.body)

        return res.status(201).json(job)
    }catch(err){
        next(err)
    }
}