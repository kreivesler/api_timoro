const deleteJobService = require('../../services/job/deleteJobService')

module.exports = async function deleteJobController(req, res, next) {
    try{
        const id = req.params
        await deleteJobService(id)

        return res.status(204).send()
    }catch(err){
        next(err)
    }
}