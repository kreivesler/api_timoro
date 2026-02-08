const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function updateJobApplicationService(jobId, amount) {
    const job = await db.Job.findByPk(jobId)

    if(!job) throw new AppError('Job not found', 404)

    await job.update({ where: { applications_count: amount }})

    return true
}