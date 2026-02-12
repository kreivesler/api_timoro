const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function updateExperience(id, data) {
    const exp = await db.Experience.findByPk(id)

    if(!exp){
        throw new AppError('Experience not found', 404)
    }

    await exp.update(data)

    return exp
}