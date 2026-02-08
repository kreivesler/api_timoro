const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function createCvService(data) {
    const cv = await db.Cv.create(data)

    if(!cv){
        throw new AppError('Cv not created', 400)
    }

    return true
}