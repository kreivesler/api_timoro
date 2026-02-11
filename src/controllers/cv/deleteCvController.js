const deleteCvService = require('../../services/cv/deleteCvService')

module.exports = async function deleteCvController(req, res, next) {
    try{
        await deleteCvService(req.params)

        return res.status(204).send()
    }catch(err){
        next(err)
    }
}