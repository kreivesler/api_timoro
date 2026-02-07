const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function deleteSkillService(skillId) {
    const skill = await db.Skill.findByPk(skillId)

    if(!skill){
        throw new AppError('Skill not exist', 404)
    }

    await skill.destroy()

    return true
}