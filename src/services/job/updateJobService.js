const db = require('../../models')

module.exports = async function updateJobService(data) {
    const job = await db.Job.update(data)

    return true
}