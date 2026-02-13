const dropCache = require('../cache.util')

async function onCreateJob() {
    await dropCache("jobs:search:*")
}

async function onUpdateJob(jobId) {
    await dropCache(`jobs:id:${jobId}`)
    await dropCache("jobs:search:*")
}

async function onDeleteJob(jobId) {
    await dropCache(`jobs:id:${jobId}`)
    await dropCache("jobs:search:*")
}

module.exports = { 
    create: onCreateJob,
    update: onUpdateJob,
    delete: onDeleteJob
 }