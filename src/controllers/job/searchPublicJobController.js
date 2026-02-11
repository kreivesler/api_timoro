const searchPublicJobService = require('../../services/job/searchPublicJobService')

module.exports = async function searchPublicJobController(req, res, next) {
    try{
        const list = await searchPublicJobService(req.query)
        
        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}