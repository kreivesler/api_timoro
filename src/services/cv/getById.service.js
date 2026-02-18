const db = require('../../models')
const AppError = require('../../utils/error.utils')
const { redisClient } = require('../../config/redis.config')

module.exports = async function getCvById(userId) {

    const key = `cvs:${userId}:user`
    const cached = await redisClient.get(key)
    const include = []

    if(cached){
        console.log('CACHE HIT')
        return JSON.parse(cached)
    }

    console.log('CACHE MISS')

    include.push({
        model: db.CvSkill,
        attributes: ['level'],
        include: [{
            model: db.Skill,
            attributes: ['name','type']
        }]
    })

    include.push({
        model: db.Experience,
        attributes: [{ exclude: ['cv_id']}]
    })

    include.push({
        model: db.Cv,
        where: { user_id: userId }
    })

    const data = await db.User.findByPk( userId, { include, attributes: ['id', 'name', 'email', 'phone_number'] })

    if(!data){
        throw new AppError('Cv not found', 404)
    }

    await redisClient.set(key, JSON.stringify(data), { EX: 120 })

    return data
}