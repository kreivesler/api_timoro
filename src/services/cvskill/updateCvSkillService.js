const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function updateCvSkillService(data) {
    const cvSkill = await db.CvSkill.update(data)

    if(!cvSkill){
        throw new AppError('CvSkill not updated', 400)
    }

    return cvSkill
}