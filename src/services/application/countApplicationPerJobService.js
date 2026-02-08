const db = require('../../models')

module.exports = async function countApplicationPerJobService(jobId) {
    const amount = await db.Application.count({ where: { job_id: jobId }})

    return amount
}