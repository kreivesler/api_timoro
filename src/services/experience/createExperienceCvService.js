const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function createExperienceCvService(data) {
    const experience = await db.Experience.create(data)

    if(!experience){
        throw new AppError('Experience not created', 400)
    }

    return experience
}