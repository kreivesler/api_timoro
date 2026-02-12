const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function deleteCv(cvId) {
    const cv = await db.Cv.findByPk(cvId)

    if(!cv){
        throw new AppError('Cv not found', 404)
    }

    await cv.destroy()

    return true
}