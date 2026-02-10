const db = require('../../models')
const AppError = require('../../utils/appError')
module.exports = async function createCvSkillService(data) {
    const cvSkill = await db.CvSkill.create(data)

    if(!cvSkill){
        throw new AppError('CvSkill not created', 400)
    }

    return cvSkill
}