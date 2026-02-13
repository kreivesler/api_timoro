const listCandidatesPerJob = require('../../services/application/list.service')

module.exports = async (req, res, next) => {
    try{
        const list = await listCandidatesPerJob(req.params.jobId, req.params.page)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}