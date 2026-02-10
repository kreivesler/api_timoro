const deleteUserService = require('../../services/user/deleteUserService')

module.exports = async function deleteUserController(req, res, next) {
    try{
        const id = req.params
        await deleteUserService(id)

        return res.status(204).send()
    }catch(err){
        next(err)
    }
}