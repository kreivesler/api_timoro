const deleteJob = require('../../services/job/delete.service')

module.exports = async (req, res, next) => {
    try{
        const id = req.validated.params.id
        await deleteJob(id)

        return res.status(204).send()
    }catch(err){
        next(err)
    }
}