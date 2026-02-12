const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function updateCvSkill(id, data) {
    const cvSkill = await db.CvSkill.findByPk(id)

    if(!cvSkill){
        throw new AppError('CvSkill not found', 404)
    }

    await cvSkill.update(data)
    
    return cvSkill
}