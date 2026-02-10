const getUserService = require('../../services/user/getUserService')

module.exports = async function getUserController(req, res, next) {
    try{
        const id = req.params
        const user = await getUserService(id)

        return res.status(200).json(user)
    }catch(err){
        next(err)
    }
}