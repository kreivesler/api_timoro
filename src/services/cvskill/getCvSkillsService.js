const db = require('../../models')

module.exports = async function getCvSkillsService(cvId) {

    const cvSkills = await db.CvSkill.findAll({
        where: { cv_id: cvId },
        attributes: ['id','level'],
        include: [{ model: db.Skill, attributes: ['name','type']}],
    })

    if(cvSkills.length === 0){
        return []
    }

    return cvSkills.map(i => ({
        id: i.id,
        name: i.skill.name,
        type: i.skill.type,
        level: i.level
    }))
    
}