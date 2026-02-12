const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function getJobById(jobId) {
    const job = await db.Job.findByPk(jobId)

    if(!job){
        throw new AppError('Job not found', 404)
    }

    return job
}