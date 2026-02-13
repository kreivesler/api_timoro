const db = require('../../models')
const { redisClient } = require('../../config/redis.config')

module.exports = async function listUser(page, role) {
    const limit = 10

    const key = `users:search:${role}:${page}`

    const cached = await redisClient.get(key)

    if(cached){
        console.log('CACHE HIT')
        return JSON.parse(cached)
    }

    console.log('CACHE MISS')

    const { count, rows } = await db.User.findAndCountAll({
        where: { role: role},
        limit: limit,
        offset: (page - 1) * limit,
        attributes: { exclude: ['password', 'createdAt', 'updatedAt', 'cpf', 'address', 'district']}
    })

    if(count === 0){
        return { count: 0, amountPages: 0, page: page, rows: []}
    }

    await redisClient.set(key, JSON.stringify({ count: count, amountPages: Math.ceil(count / limit), page: page, rows: rows}), { EX: 60 })

    return { count: count, amountPages: Math.ceil(count / limit), page: page, rows: rows}
}