const getCvSkillsService = require('../../services/cvskill/getCvSkillsService')

module.exports = async function getCvSkillsController(req, res, next) {
    try{
        const cvSkills = await getCvSkillsService(req.params)

        return res.status(200).json(cvSkills)
    }catch(err){
        next(err)
    }
}