const getCvById = require('../../services/cv/getById.service')

module.exports = async (req, res, next) => {
    try{
        const userId = req.validated.params.id
        const cv = await getCvById(userId)

        return res.status(200).json(cv)
    }catch(err){
        next(err)
    }
}