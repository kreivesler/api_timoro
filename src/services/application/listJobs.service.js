const db = require('../../models')
const { redisClient } = require('../../config/redis.config')

module.exports = async function listJobs(userId, page) {
    const limit = 10

    const key = `users:${userId}:${page}:jobs`
    const cached = await redisClient.get(key)

    if(cached){
        console.log('CACHE HIT')
        return JSON.parse(cached)
    }

    console.log('CACHE MISS')

    const { count, rows } = await db.Application.findAndCountAll({
        where: { user_id: userId },
        limit: limit,
        offset: (page - 1) * limit,
        include: [{ 
            model: db.Job, 
            attributes: ['id', 'title', 'status', 'city'],
            include: [{ model: db.Company, attributes: ['name']}]
        }],
        distinct: true,
        attributes: ['id']
    })

    if(count === 0) return { count: 0, amountPages: 0, page: page, rows: []}

    const list = rows.map(i => ({
        id: i.id,
        job_id: i.Job.id,
        title: i.Job.title,
        status: i.Job.status,
        city: i.Job.city,
        company: i.Job.Company.name
    }))

    await redisClient.set(key, JSON.stringify(list), { EX: 60 })

    return { count: count, amountPages: Math.ceil(count / limit), page: page, rows: list }
}