const getJobById = require('../../services/job/getById.service')

module.exports = async (req, res, next) => {
    try{
        const id = req.validated.params.id
        const job = await getJobById(id)

        return res.status(200).json(job)
    }catch(err){
        next(err)
    }
}