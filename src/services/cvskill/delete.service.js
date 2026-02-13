const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function deleteCvSkill(cvSkillId) {
    const skill = await db.CvSkill.findByPk(cvSkillId)

    if(!skill){
        throw new AppError('Skill not found', 404)
    }

    await skill.destroy()

    return true
}