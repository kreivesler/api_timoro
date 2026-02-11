const listUserService = require('../../services/user/listUserService')

module.exports = async function listUserController(req, res, next) {
    try{
        const list = await listUserService(req.params)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}