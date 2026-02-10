const countPerUserAdminService = require('../../services/user/countPerUserAdminService')

module.exports = async function countPerUserAdminController(req, res, next) {
    try{
        const amount = await countPerUserAdminService()

        return res.status(200).json(amount)
    }catch(err){
        next(err)
    }
}