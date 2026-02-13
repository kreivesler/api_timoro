const db = require('../../models')
const AppError = require('../../utils/error.utils')
const { redisClient } = require('../../config/redis.config')

module.exports = async function getUserById(userId) {

    const key = `users:id:${userId}`

    const cached = await redisClient.get(key)

    if(cached){
        console.log('CACHE HIT')
        return JSON.parse(cached)
    }

    console.log('CACHE MISS')

    const user = await db.User.findByPk(userId, {
        attributes: { exclude: ['password']}
    })

    if(!user){
        throw new AppError('User not found', 404)
    }

    await redisClient.set(key, JSON.stringify(user),{ EX: 120 })

    return user
}