const db = require('../../models')
const AppError = require('../../utils/error.utils')
const cvSkillCache = require('../../utils/cache/cvskill.cache')

module.exports = async function deleteCvSkill(cvSkillId) {
    const skill = await db.CvSkill.findByPk(cvSkillId)

    if(!skill){
        throw new AppError('Skill not found', 404)
    }

    await skill.destroy()
    await cvSkillCache.delete(cvSkillId)

    return true
}