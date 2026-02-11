const createApplication = require('../../services/application/create.service')

module.exports = async (req, res, next) => {
    try{
        await createApplication(req.body)

        return res.status(201).send()
    }catch(err){
        next(err)
    }
}