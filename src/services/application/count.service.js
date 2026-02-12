const db = require('../../models')

module.exports = async function countApplication(jobId) {
    const amount = await db.Application.count({ where: { job_id: jobId }})

    return amount
}