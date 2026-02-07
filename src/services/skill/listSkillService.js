const db = require('../../models')

module.exports = async function listSkillService(page) {
    const limit = 20
    const { count, rows } = await db.Skill.findAndCountAll({
        limit: limit,
        offset: (page - 1) * limit
    })

    if(count === 0 ){
        return { count: 0, countPages: 0, page: page, rows: []}
    }

    return { count: count, countPages: Math.ceil(count / limit), page: page, rows: rows }
}