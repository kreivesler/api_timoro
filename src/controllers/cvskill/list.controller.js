const listSkills = require('../../services/cvskill/list.service')

module.exports = async (req, res, next) => {
    try{
        const list = await listSkills(req.params.cvId, req.params.page)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}