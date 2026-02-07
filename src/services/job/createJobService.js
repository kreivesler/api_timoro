const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function createJobService(data) {
    const job = await db.Job.create(data)

    if(!job){
        throw new AppError('Job not created', 400)
    }

    return true
}