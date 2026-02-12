const listUser = require('../../services/user/list.service')

module.exports = async (req, res, next) => {
    try{
        const list = await listUser(req.params.page, req.params.role)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}