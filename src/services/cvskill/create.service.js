const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function createCvSkill(data) {
    const cvSkill = await db.CvSkill.create(data)

    if(!cvSkill){
        throw new AppError('CvSkill not created', 400)
    }

    return cvSkill
}