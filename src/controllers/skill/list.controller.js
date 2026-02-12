const listSkill = require('../../services/skill/list.service')

module.exports = async (req, res, next) => {
    try{
        const list = await listSkill(req.params.page)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}