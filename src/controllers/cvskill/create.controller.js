const createCvSkill = require('../../services/cvskill/create.service')

module.exports = async (req, res, next) => {
    try{
        const cvSkill = await createCvSkill(req.body)

        return res.status(201).json(cvSkill)
    }catch(err){
        next(err)
    }
}