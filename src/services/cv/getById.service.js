const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function getCvById(cvId) {
    const data = await db.Cv.findByPk(cvId)

    if(!data){
        throw new AppError('Cv not found', 404)
    }

    return data
}