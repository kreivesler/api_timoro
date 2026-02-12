const getCvById = require('../../services/cv/getById.service')

module.exports = async (req, res, next) => {
    try{
        const cv = await getCvById(req.params.id)

        return res.status(200).json(cv)
    }catch(err){
        next(err)
    }
}