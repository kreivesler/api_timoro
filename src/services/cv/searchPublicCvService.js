const db = require('../../models')

module.exports = async function searchPublicCvService(filters) {
    const limit = 10
    const where = {}
    const include = []

    if(filters.availableForHire) where.available_for_hire = filters.availableForHire
    if(filters.educationLevel) where.education_level = filters.educationLevel
    if(filters.city) where.city = filters.city
    if(filters.state) where.state = filters.state
    if(filters.district) where.district = filters.district
    if(filters.workMode) where.work_mode = filters.workMode
    if(filters.country) include.push({
        model: db.User,
        where: { country: filters.country }
    })
    
    if(filters.skill) include.push({
        model: db.CvSkill,
        include: [{
            model: db.Skill,
            where: { name: filters.skill },
            attributes: []
        }],
        attributes: [],
    })

    include.push({
        model: db.User,
        attributes: ['id','name']
    })

    const { count, rows } = await db.Cv.findAndCountAll({
        where,
        include,
        limit: limit,
        offset: (filters.page - 1) * limit,
        distinct: true
    })

    if(count === 0) return { count: 0, amountPages: 0, page: filters.page, rows: []}

    return {
        count: count,
        amountPages: Math.ceil(count / limit),
        page: filters.page,
        rows: rows
    }
}