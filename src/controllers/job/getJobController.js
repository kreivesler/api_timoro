const getJobService = require('../../services/job/getJobService')

module.exports = async function getJobController(req, res, next) {
    try{
        const id = req.params
        const job = await getJobService(id)

        return res.status(200).json(job)
    }catch(err){
        next(err)
    }
}