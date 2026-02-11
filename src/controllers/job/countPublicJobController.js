const countPublicJobService = require('../../services/job/countPublicJobService')

module.exports = async function countPublicJobController(req, res, next) {
    try{
        const amount = await countPublicJobService(req.query)

        return res.status(200).json(amount)
    }catch(err){
        next(err)
    }
}