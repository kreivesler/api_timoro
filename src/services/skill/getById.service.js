const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function getSkillById(skillId) {
    const skill = await db.Skill.findByPk(skillId)

    if(!skill){
        throw new AppError('Skill not found', 404)
    }

    return skill
}