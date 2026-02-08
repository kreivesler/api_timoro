const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function deleteExperienceCvService(expId) {
    const exp = await db.Experience.findByPk(expId)

    if(!exp) throw new AppError('Experience not found', 404)

    await exp.destroy()

    return true
}