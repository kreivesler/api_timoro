const db = require('../../models')

module.exports = async function listJobService(filters) {
    const limit = 10
    const { count, rows } = await db.Job.findAndCountAll({
        where: { company_id: Number(filters.companyId) },
        limit: limit,
        offset: (filters.page - 1) * limit
    })

    if(count === 0) return { count: 0, amountPages: 0, page: filters.page, rows: []}

    return { count: count, amountPages: Math.ceil(count / limit), page: filters.page, rows: rows }
}