const getUserById = require('../../services/user/getById.service')

module.exports = async (req, res, next) => {
    try{
        const id = req.params.id
        const user = await getUserById(id)

        return res.status(200).json(user)
    }catch(err){
        next(err)
    }
}