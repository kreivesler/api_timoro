const updateCvSkill = require('../../services/cvskill/update.service')

module.exports = async (req, res, next) => {
    try{
        const cvSkill = await updateCvSkill(req.params.id, req.body)

        return res.status(201).json(cvSkill)
    }catch(err){
        next(err)
    }
}