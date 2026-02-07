const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function getJobService(jobId) {
    const job = await db.Job.findByPk(jobId)

    if(!job){
        throw new AppError('Job not found', 404)
    }

    return job
}