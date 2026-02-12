const listJob = require('../../services/job/list.service')

module.exports = async (req, res, next) => {
    try{
        const list = await listJob(req.params.id, req.params.page)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}