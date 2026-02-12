const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function updateJob(id, data) {
    const job = await db.Job.findByPk(id)
    
    if(!job){
        throw new AppError('Job not found', 404)
    }

    await job.update(data)

    return job
}