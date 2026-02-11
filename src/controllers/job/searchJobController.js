const searchJobService = require('../../services/job/searchJobService')

module.exports = async function searchJobController(req, res, next) {
    try{
        const list = await searchJobService(req.query)
        
        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}