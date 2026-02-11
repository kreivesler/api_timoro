const countJob = require('../../services/job/count.service')

module.exports = async (req, res, next) => {
    try{
        const amount = await countJob(req.query)

        return res.status(200).json(amount)
    }catch(err){
        next(err)
    }
}