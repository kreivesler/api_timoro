const db = require('../../models')

module.exports = async function listJobs(userId, page) {
    const limit = 10
    const { count, rows } = await db.Application.findAndCountAll({
        where: { user_id: userId },
        limit: limit,
        offset: (page - 1) * limit,
        include: [{ 
            model: db.Job, 
            attributes: ['id', 'title', 'status', 'city'],
            include: [{ model: db.Company, attributes: ['name']}]
        }],
        distinct: true,
        attributes: ['id']
    })

    if(count === 0) return { count: 0, amountPages: 0, page: page, rows: []}

    return { count: count, amountPages: Math.ceil(count / limit), page: page, rows: rows }
}