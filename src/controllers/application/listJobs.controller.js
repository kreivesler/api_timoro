const listJobs = require('../../services/application/listJobs.service')

module.exports = async (req, res, next) => {
    try{
        const list = await listJobs(req.params.userId, req.params.page)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}