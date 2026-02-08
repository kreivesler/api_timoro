const db = require('../../models')
const AppError = require('../../utils/appError')
module.exports = async function deleteCvSkillService(cvSkillId) {
    const skill = await db.CvSkill.findByPk(cvSkillId)

    if(!skill){
        throw new AppError('Skill not found', 404)
    }

    await skill.destroy()

    return true
}