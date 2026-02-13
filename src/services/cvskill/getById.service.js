const db = require('../../models')
const { redisClient } = require('../../config/redis.config')

module.exports = async function getCvSkillsById(cvId) {

    const key = `cvs:${cvId}:skills`
    const cached = await redisClient.get(key)

    if(cached){
        console.log('CACHED HIT')
        return JSON.parse(cached)
    }

    console.log('CACHE MISS')

    const cvSkills = await db.CvSkill.findAll({
        where: { cv_id: cvId },
        attributes: ['id','level'],
        include: [{ model: db.Skill, attributes: ['name','type']}],
    })

    if(cvSkills.length === 0){
        return []
    }

    const result = cvSkills.map(i => ({
        id: i.id,
        name: i.Skill.name,
        type: i.Skill.type,
        level: i.level
    }))

    await redisClient.set(key, JSON.stringify(result), { EX: 60 })

    return result
    
}