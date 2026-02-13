const db = require('../../models')
const AppError = require('../../utils/error.utils')
const jobCache = require('../../utils/cache/job.cache')

module.exports = async function createJob(data) {
    const job = await db.Job.create(data)

    if(!job){
        throw new AppError('Job not created', 400)
    }

    await jobCache.create()

    return job
}