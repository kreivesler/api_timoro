const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function createExperience(data) {
    const experience = await db.Experience.create(data)

    if(!experience){
        throw new AppError('Experience not created', 400)
    }

    return experience
}