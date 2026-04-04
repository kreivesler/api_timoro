const db = require('../../models')
const { redisClient } = require('../../config/redis.config')
const { normalizeCvFilters } = require('../../utils/normalizeFilters.utils')
const sortObject = require('../../utils/sortobject.utils')

module.exports = async function searchCv(filters) {
    const limit = 10
    const where = {}
    const include = []

    const normalized = normalizeCvFilters(filters)
    const sorted = sortObject(normalized)
    const key = `cvs:search:${JSON.stringify(sorted)}`

    const cached = await redisClient.get(key)

    if(cached){
        console.log('CACHE HIT')
        return JSON.parse(cached)
    }

    console.log('CACHE MISS')

    if(filters.availableForHire) where.available_for_hire = filters.availableForHire
    if(filters.educationLevel) where.education_level = filters.educationLevel
    if(filters.city) where.city = filters.city
    if(filters.state) where.state = filters.state
    if(filters.district) where.district = filters.district
    if(filters.workMode) where.work_mode = filters.workMode
    if(filters.country) include.push({
        model: db.User,
        where: { country: filters.country },
        attributes: []
    })
    
    if(filters.skill) include.push({
        model: db.CvSkill,
        include: [{
            model: db.Skill,
            where: { name: filters.skill },
            attributes: []
        }],
        attributes: [],
    })

    include.push({
        model: db.User,
        attributes: ['id','name', 'is_premium']
    })

    const { count, rows } = await db.Cv.findAndCountAll({
        where,
        include,
        limit: limit,
        offset: (filters.page - 1) * limit,
        distinct: true,
        attributes: ['id', 'state', 'city', 'available_for_hire'],
        order: [
            [db.User, 'is_premium', 'DESC']
        ]
    })

    if(count === 0) return { count: 0, amountPages: 0, page: filters.page, rows: []}

    await redisClient.set(key, JSON.stringify({
        count: count,
        amountPages: Math.ceil(count / limit),
        page: filters.page,
        rows: rows
    }), { EX: 60 })

    return {
        count: count,
        amountPages: Math.ceil(count / limit),
        page: filters.page,
        rows: rows
    }
}