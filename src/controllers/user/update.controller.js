const updateUser = require('../../services/user/update.service')

module.exports = async (req, res, next) => {
    try{
        const id = req.validated.params.id
        const data = req.validated.body

        const user = await updateUser(id, data)

        return res.status(201).json(user)
    }catch(err){
        next(err)
    }
}