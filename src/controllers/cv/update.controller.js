const updateCv = require('../../services/cv/update.service')

module.exports = async (req, res, next) => {
    try{
        const id = req.validated.params.id
        const data = req.validated.body
        const cv = await updateCv(id, data)

        return res.status(201).json(cv)
    }catch(err){
        next(err)
    }
}