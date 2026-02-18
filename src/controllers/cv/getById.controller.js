const getCvById = require('../../services/cv/getById.service')

module.exports = async (req, res, next) => {
    try{
        const id = req.validated.params.id
        const cv = await getCvById(id)

        return res.status(200).json(cv)
    }catch(err){
        next(err)
    }
}