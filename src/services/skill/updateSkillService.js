const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function updateSkillService(data) {
    const skill = await db.Skill.update(data)

    if(!skill){
        throw new AppError('Skill not updated', 400)
    }

    return skill
}