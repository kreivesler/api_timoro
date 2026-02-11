const getExperiencesById = require('../../services/experience/getById.service')

module.exports = async (req, res, next) => {
    try{
        const list = await getExperiencesById(req.params)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}