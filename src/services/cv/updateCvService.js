const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function updateCvService(data) {
    const cv = await db.Cv.update(data)

    if(!cv){
        throw new AppError('Cv not found', 404)
    }

    return true
}