const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function getSkillService(skillId) {
    const skill = await db.Skill.findByPk(skillId)

    if(!skill){
        throw new AppError('Skill not found', 404)
    }

    return skill
}