const listJob = require('../../services/job/list.service')

module.exports = async (req, res, next) => {
    try{
        const companyId = req.validated.params.id
        const page = req.validated.params.page
        const list = await listJob(companyId, page)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}