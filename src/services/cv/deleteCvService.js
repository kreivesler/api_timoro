const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function deleteCvService(cvId) {
    const cv = await db.Cv.findByPk(cvId)

    if(!cv){
        throw new AppError('Cv not found', 404)
    }

    await cv.destroy()

    return true
}