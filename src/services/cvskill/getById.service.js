const db = require('../../models')

module.exports = async function getCvSkillsById(cvId) {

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
        name: i.Skill.name,
        type: i.Skill.type,
        level: i.level
    }))
    
}