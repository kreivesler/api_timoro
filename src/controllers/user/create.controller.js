const createUser = require('../../services/user/create.service')

module.exports = async (req, res, next) => {
    try{
        const data = req.validated.body
        const user = await createUser(data)

        return res.status(201).json(user)
    }catch(err){
        next(err)
    }
}