const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function getCvService(cvId) {
    const data = await db.Cv.findByPk(cvId)

    if(!data){
        throw new AppError('Cv not found', 404)
    }

    return data
}