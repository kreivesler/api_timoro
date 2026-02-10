const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function updateCvService(id, data) {
    const cv = await db.Cv.findByPk(id)

    if(!cv){
        throw new AppError('Cv not found', 404)
    }
    
    await cv.update(data)

    return cv
}