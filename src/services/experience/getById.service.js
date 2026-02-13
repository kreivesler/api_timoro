const db = require('../../models')
const { redisClient } = require('../../config/redis.config')

module.exports = async function getExperiencesById(cvId) {

    const key = `cvs:${cvId}:exp`
    const cached = await redisClient.get(key)

    if(cached){
        console.log('CACHE HIT')
        return JSON.parse(cached)
    }
    
    console.log('CACHE MISS')

    const experiences = await db.Experience.findAll({
        where: { cv_id: cvId },
        attributes:  { exclude: ['cv_id' ]}
    })

    if(experiences.length === 0) return []

    await redisClient.set(key, JSON.stringify(experiences), { EX: 60 })

    return experiences
}