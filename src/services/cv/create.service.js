const db = require('../../models')
const AppError = require('../../utils/error.utils')
const cvCache = require('../../utils/cache/cv.cache')

module.exports = async function createCv(data) {
    const cv = await db.Cv.create(data)

    if(!cv){
        throw new AppError('Cv not created', 400)
    }

    await cvCache.create()

    return cv
}