const getCvSkillsById = require('../../services/cvskill/getById.service')

module.exports = async (req, res, next) => {
    try{
        const cvSkills = await getCvSkillsById(req.params.id)

        return res.status(200).json(cvSkills)
    }catch(err){
        next(err)
    }
}