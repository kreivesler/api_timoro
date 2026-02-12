const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function updateSkill(id, data) {
    const skill = await db.Skill.findByPk(id)

    if(!skill){
        throw new AppError('Skill not found', 404)
    }

    await skill.update(data)
    
    return skill
}