const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function updateSkillService(id, data) {
    const skill = await db.Skill.findByPk(id)

    if(!skill){
        throw new AppError('Skill not found', 404)
    }

    await skill.update(data)
    
    return skill
}