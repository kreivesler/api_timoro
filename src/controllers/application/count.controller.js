const countApplication = require('../../services/application/count.service')

module.exports = async (req, res, next) => {
    try{
        const amount = await countApplication(req.params.jobId)

        return res.status(200).json(amount)
    }catch(err){
        next(err)
    }
}