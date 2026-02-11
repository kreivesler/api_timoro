const createUser = require('../../services/user/create.service')

module.exports = async (req, res, next) => {
    try{
        const user = await createUser(req.body)

        return res.status(201).json(user)
    }catch(err){
        next(err)
    }
}