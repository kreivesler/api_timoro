const createExperience = require('../../services/experience/create.service')

module.exports = async (req, res, next) => {
    try{
        const experience = await createExperience(req.body)

        return res.status(201).json(experience)
    }catch(err){
        next(err)
    }
}