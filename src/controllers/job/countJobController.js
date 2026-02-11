const countJobService = require('../../services/job/countJobService')

module.exports = async function countJobController(req, res, next) {
    try{
        const amount = await countJobService(req.query)

        return res.status(200).json(amount)
    }catch(err){
        next(err)
    }
}