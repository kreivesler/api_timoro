const deleteUser = require('../../services/user/delete.service')

module.exports = async (req, res, next) => {
    try{
        const id = req.params
        await deleteUser(id)

        return res.status(204).send()
    }catch(err){
        next(err)
    }
}