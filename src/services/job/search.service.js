const db = require('../../models')
const { Op } = require('sequelize')
const { redisClient } = require('../../config/redis.config')
const { normalizeJobFilters } = require('../../utils/normalizeFilters.utils')
const sortObject = require('../../utils/sortobject.utils')

module.exports = async function searchJob(filters) {
    const limit = 10
    const where = {}

    const normalized = normalizeJobFilters(filters)
    const sorted = sortObject(normalized)

    const cacheKey = `jobs:search${JSON.stringify(sorted)}`

    const cached = await redisClient.get(cacheKey)

    if(cached) {
        console.log('CACHE HIT')
        return JSON.parse(cached)
    }

    console.log('CACHE MISS')

    if(filters.title) where.title = { [Op.iLike]: `%${filters.title}%`}
    if(filters.companyId) where.company_id = filters.companyId
    if(filters.status) where.status = filters.status || 'open'
    if(filters.country) where.country = filters.country
    if(filters.city) where.city = filters.city
    if(filters.remote) where.remote = filters.remote
    if(filters.experience) where.experience = filters.experience
    if(filters.nivel) where.nivel = filters.nivel
    if(filters.state) where.state = filters.state


    const { count, rows } = await db.Job.findAndCountAll({
        where,
        limit: limit,
        offset: (filters.page - 1) * limit,
        distinct: true,
        include: [{ model: db.Company, attributes: []}],
        order: [['created_at', 'DESC']],
        attributes: ['id','company_id', 'title', 'country', 'state', 'city', 'remote', 'experience']
    })

    if(count === 0){
        return { count: 0, amountPages: 0, page: filters.page, rows: []}
    }

    await redisClient.set(cacheKey, JSON.stringify({
        count: count,
        amountPages: Math.ceil(count / limit),
        page: filters.page,
        rows: rows
    }),{ EX: 60 })

    return {
        count: count,
        amountPages: Math.ceil(count / limit),
        page: filters.page,
        rows: rows
    }
}