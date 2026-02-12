const updateCv = require('../../services/cv/update.service')

module.exports = async (req, res, next) => {
    try{
        const cv = await updateCv(req.params.id, req.body)

        return res.status(201).json(cv)
    }catch(err){
        next(err)
    }
}