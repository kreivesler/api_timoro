const db = require('../../models')
const { redisClient } = require('../../config/redis.config')

module.exports = async function listCandidatesPerJob(jobId, page) {
    const limit = 10

    const key = `jobs:${jobId}:${page}:candidates`
    const cached = await redisClient.get(key)

    if(cached){
        console.log('CACHE HIT')
        return JSON.parse(cached)
    }

    console.log('CACHE MISS')

    const { count, rows } = await db.Application.findAndCountAll({
        where: { job_id: jobId },
        limit: limit,
        offset: (page - 1) * limit,
        include: [
            { 
                model: db.User, 
                attributes: ['id', 'name', 'email', 'phone_number', 'city'],
                include: { model: db.Cv, attributes: ['id']}
            }
        ],
        attributes: ['id', 'ai_score', 'ai_reason'],
        order: [['ai_score', 'DESC NULLS LAST']]
    })

    if(count === 0)return { count: 0, amountPages: 0, page: page, rows: [] }

    const candidates = rows.map(i =>({ 
        id: i.User.id,
        application_id: i.id,
        ai_score: i.ai_score,
        ai_reason: i.ai_reason,
        name: i.User.name, 
        email: i.User.email, 
        phone_number: i.User.phone_number, 
        city: i.User.city, 
        cv_id: i.User.Cv ? i.User.Cv.id : null 
    }))

    await redisClient.set(key, JSON.stringify(candidates), { EX: 60 })
    
    return { count: count, amountPages: Math.ceil(count / limit), page: page, rows: candidates }
}