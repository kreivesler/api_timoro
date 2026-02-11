const createCvService = require('../../services/cv/createCvService')

module.exports = async function createCvController(req, res, next) {
   try{
    const cv = await createCvService(req.body)

    return res.status(201).json(cv)
   }catch(err){
    next(err)
   } 
}