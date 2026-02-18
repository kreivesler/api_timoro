const searchJob = require('../../services/job/search.service')

module.exports = async (req, res, next) => {
    try{
        const filters = req.query
        const list = await searchJob(filters)
        
        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}