const db = require('../../models')
const AppError = require('../../utils/error.utils')
const jobCache = require('../../utils/cache/job.cache')

module.exports = async function deleteJob(jobId) {
    const job = await db.Job.findByPk(jobId)

    if(!job){
        throw new AppError('Job not exist', 404)
    }

    await job.destroy()
    await jobCache.delete(jobId)

    return true
}