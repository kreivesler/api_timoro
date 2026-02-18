const db = require('../../models')
const AppError = require('../../utils/error.utils')
const cvCache = require('../../utils/cache/cv.cache')

module.exports = async function deleteCv(cvId) {
    const cv = await db.Cv.findByPk(cvId)

    if(!cv){
        throw new AppError('Cv not found', 404)
    }

    await cv.destroy()
    await cvCache.delete(cv.user_id)

    return true
}