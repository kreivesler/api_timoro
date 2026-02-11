const updateExperience = require('../../services/experience/update.service')

module.exports = async (req, res, next) => {
    try{
        const experience = await updateExperience(req.params, req.body)

        return res.status(201).json(experience)
    }catch(err){
        next(err)
    }
}