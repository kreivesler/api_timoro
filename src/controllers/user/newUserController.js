const newUserService = require('../../services/user/newUserService')

module.exports = async function newUserController(req, res, next) {
    try{
        const user = await newUserService(req.body)

        return res.status(201).json(user)
    }catch(err){
        next(err)
    }
}