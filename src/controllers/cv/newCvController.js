const newCvService = require('../../services/cv/newCvService')

module.exports = async function newCvController(req, res, next) {
   try{
    const cv = await newCvService(req.body)

    return res.status(201).json(cv)
   }catch(err){
    next(err)
   } 
}