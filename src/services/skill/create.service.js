const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function createSkill(data) {
    const skill = await db.Skill.create(data)

    if(!skill){
        throw new AppError('Skill not created', 400)
    }

    return skill
}