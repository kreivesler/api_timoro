const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function updateExperienceCvService(data) {
    const exp = await db.Experience.update(data)

    if(!exp){
        throw new AppError('Experience not found', 404)
    }

    return true
}