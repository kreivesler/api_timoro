const listJobService = require('../../services/job/listJobService')

module.exports = async function listJobController(req, res, next) {
    try{
        const list = await listJobService(req.params)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}