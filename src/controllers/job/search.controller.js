const searchJob = require('../../services/job/search.service')

module.exports = async (req, res, next) => {
    try{
        const list = await searchJob(req.query)
        
        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}