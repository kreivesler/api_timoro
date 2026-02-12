const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function createCv(data) {
    const cv = await db.Cv.create(data)

    if(!cv){
        throw new AppError('Cv not created', 400)
    }

    return cv
}