const dropCache = require('../cache.util')

async function onCreateCvSkill() {
    await dropCache("cvskill:search:*")
}

async function onUpdateCvSkill(cvSkillId) {
    await dropCache(`cvskill:id:${cvSkillId}`)
    await dropCache("cvskill:search:*")
}

async function onDeleteCvSkill(cvSkillId) {
    await dropCache(`cvskill:id:${cvSkillId}`)
    await dropCache("cvskill:search:*")
}

module.exports = {
    create: onCreateCvSkill,
    update: onUpdateCvSkill,
    delete: onDeleteCvSkill
}