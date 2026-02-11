const newCv = require('../../services/cv/create.service')

module.exports = async (req, res, next) => {
   try{
    const cv = await newCv(req.body)

    return res.status(201).json(cv)
   }catch(err){
    next(err)
   } 
}