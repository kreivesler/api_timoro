const db = require('../../models')
const { redisClient } = require('../../config/redis.config')

module.exports = async function listSkills(cvId, page) {
    const limit = 5

    const key = `cvskill:search:${cvId}:${page}`
    const cached = await redisClient.get(key)

    if(cached){
        console.log('CACHE HIT')
        return JSON.parse(cached)
    }

    console.log('CACHE MISS')

    const { count, rows } = await db.CvSkill.findAndCountAll({
        where: { cv_id: cvId },
        limit: limit,
        offset: (page - 1) * limit,
        attributes: ['level'],
        include: [{
            model: db.Skill,
            attributes: ['name']
        }]
    })

    if(count === 0) return { count: 0, amountPages: 0, page: page, rows: []}

    await redisClient.set(key, JSON.stringify({ count: count, amountPages: Math.ceil(count / limit), page: page, rows: rows }), { EX: 60 })

    return { count: count, amountPages: Math.ceil(count / limit), page: page, rows: rows }
}