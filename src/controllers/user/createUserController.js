const createUserService = require('../../services/user/createUserService')

module.exports = async function createUserController(req, res, next) {
    try{
        const user = await createUserService(req.body)

        return res.status(201).json(user)
    }catch(err){
        next(err)
    }
}