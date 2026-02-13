const db = require('../../models')
const AppError = require('../../utils/error.utils')
const cvSkillCache = require('../../utils/cache/cvskill.cache')

module.exports = async function createCvSkill(data) {
    const cvSkill = await db.CvSkill.create(data)

    if(!cvSkill){
        throw new AppError('CvSkill not created', 400)
    }

    await cvSkillCache.create()

    return cvSkill
}