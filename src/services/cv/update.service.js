const db = require('../../models')
const AppError = require('../../utils/error.utils')
const cvCache = require('../../utils/cache/cv.cache')

module.exports = async function updateCv(id, data) {
    const cv = await db.Cv.findByPk(id)

    if(!cv){
        throw new AppError('Cv not found', 404)
    }
    
    await cv.update(data)
    await cvCache.update(cv.user_id)

    return cv
}