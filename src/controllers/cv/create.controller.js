const newCv = require('../../services/cv/create.service')

module.exports = async (req, res, next) => {
   try{
      const data = req.validated.body
      const cv = await newCv(data)

      return res.status(201).json(cv)
   }catch(err){
    next(err)
   } 
}