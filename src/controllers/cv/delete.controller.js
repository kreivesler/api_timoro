const deleteCv = require('../../services/cv/delete.service')

module.exports = async (req, res, next) => {
    try{
        await deleteCv(req.params.id)

        return res.status(204).send()
    }catch(err){
        next(err)
    }
}