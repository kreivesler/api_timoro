const { redisClient } = require('../config/redis.config')

module.exports = async function dropCache(pattern) {
    const stream = redisClient.scanIterator({ MATCH: pattern, COUNT: 100 })

    const keys = []

    for await (const key of stream){
        keys.push(key)
    }

    if(keys.length){
        await redisClient.del(...keys)
    }
}