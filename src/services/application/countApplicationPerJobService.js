const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function countApplicationPerJobService(jobId) {
    const job = await db.Job.findByPk(jobId)

    if(!job){
        throw new AppError('Job not found', 404)
    }
    
    const amount = await db.Application.count({ where: { job_id: jobId }})

    return amount
}