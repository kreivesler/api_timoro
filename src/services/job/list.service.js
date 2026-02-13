const db = require('../../models')
const { redisClient } = require('../../config/redis.config')

module.exports = async function listJob(companyId, page) {
    const limit = 10

    const cacheKey = `jobs:search:${companyId}:${page}`

    const cached = await redisClient.get(cacheKey)
    if(cached){
        console.log('CACHE HIT')
        return JSON.parse(cached)
    }

    console.log('CACHED MISS')

    const { count, rows } = await db.Job.findAndCountAll({
        where: { company_id: companyId },
        limit: limit,
        offset: (page - 1) * limit,
        attributes: ['id', 'title', 'status','country', 'state', 'city', 'applications_count']
    })

    if(count === 0) return { count: 0, amountPages: 0, page: page, rows: []}

    
    await redisClient.set(cacheKey, JSON.stringify({ count: count, amountPages: Math.ceil(count / limit), page: page, rows: rows }), { EX: 60 })

    return { count: count, amountPages: Math.ceil(count / limit), page: page, rows: rows }
}