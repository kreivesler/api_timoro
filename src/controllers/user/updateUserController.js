const updateUserService = require('../../services/user/updateUserService')

module.exports = async function updateUserController(req, res, next) {
    try{
        const id = req.params
        const data = req.body

        const user = await updateUserService(id, data)

        return res.status(201).json(user)
    }catch(err){
        next(err)
    }
}