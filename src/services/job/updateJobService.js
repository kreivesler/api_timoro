const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function updateJobService(id, data) {
    const job = await db.Job.findByPk(id)
    
    if(!job){
        throw new AppError('Job not found', 404)
    }

    await job.update(data)

    return job
}