const createApplicationService = require('../../services/application/createApplicationService')

module.exports = async function createApplicationController(req, res, next) {
    try{
        await createApplicationService(req.body)

        return res.status(201).send()
    }catch(err){
        next(err)
    }
}