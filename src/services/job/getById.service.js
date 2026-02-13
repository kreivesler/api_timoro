const db = require('../../models')
const AppError = require('../../utils/error.utils')
const { redisClient } = require('../../config/redis.config')

module.exports = async function getJobById(jobId) {
    const key = `jobs:${jobId}:id`

    const cached = await redisClient.get(key)
    if(cached){
        console.log('CACHE HIT')
        return JSON.parse(cached)
    }

    console.log('CACHE MISS')

    const job = await db.Job.findByPk(jobId)

    if(!job){
        throw new AppError('Job not found', 404)
    }

    await redisClient.set(key, JSON.stringify(job), { EX: 120})

    return job
}