const deleteCv = require('../../services/cv/delete.service')

module.exports = async (req, res, next) => {
    try{
        const id = req.validated.params.id
        await deleteCv(id)

        return res.status(204).send()
    }catch(err){
        next(err)
    }
}