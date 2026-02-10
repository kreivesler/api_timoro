const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function updateExperienceCvService(id, data) {
    const exp = await db.Experience.findByPk(id)

    if(!exp){
        throw new AppError('Experience not found', 404)
    }

    await exp.update(data)

    return exp
}