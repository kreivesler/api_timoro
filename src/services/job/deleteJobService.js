const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function deleteJobService(jobId) {
    const job = await db.Job.findByPk(jobId)

    if(!job){
        throw new AppError('Job not exist', 404)
    }

    await job.destroy()

    return true
}