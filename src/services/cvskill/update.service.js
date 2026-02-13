const db = require('../../models')
const AppError = require('../../utils/error.utils')
const cvSkillCache = require('../../utils/cache/cvskill.cache')

module.exports = async function updateCvSkill(id, data) {
    const cvSkill = await db.CvSkill.findByPk(id)

    if(!cvSkill){
        throw new AppError('CvSkill not found', 404)
    }

    await cvSkill.update(data)
    await cvSkillCache.update(id)
    
    return cvSkill
}