const countCompany = require('../../services/company/count.service')

module.exports = async (req, res, next) => {
    try{
        const amount =  await countCompany()

        return res.status(200).json(amount)
    }catch(err){
        next(err)
    }
}