const listUser = require('../../services/user/list.service')

module.exports = async (req, res, next) => {
    try{
        const list = await listUser(req.params)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}