const newApplicationService = require('../../services/application/newApplicationService')

module.exports = async function newApplicationController(req, res, next) {
    try{
        await newApplicationService(req.body)

        return res.status(201).send()
    }catch(err){
        next(err)
    }
}