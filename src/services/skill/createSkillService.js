const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function createSkillService(data) {
    const skill = await db.Skill.create(data)

    if(!skill){
        throw new AppError('Skill not created', 400)
    }

    return skill
}