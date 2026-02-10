const countUserService = require('../../services/user/countUserService')

module.exports = async function countPerUserController(req, res, next) {
    try{
        const amount = await countUserService()

        return res.status(200).json(amount)
    }catch(err){
        next(err)
    }
}