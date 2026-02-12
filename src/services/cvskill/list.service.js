const db = require('../../models')

module.exports = async function listSkills(cvId, page) {
    const limit = 5

    const { count, rows } = await db.CvSkill.findAndCountAll({
        where: { cv_id: cvId },
        limit: limit,
        offset: (page - 1) * limit,
        attributes: ['level'],
        include: [{
            model: db.Skill,
            attributes: ['name']
        }]
    })

    if(count === 0) return { count: 0, amountPages: 0, page: page, rows: []}

    return { count: count, amountPages: Math.ceil(count / limit), page: page, rows: rows }
}