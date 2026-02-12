const db = require('../../models')

module.exports = async function listJob(companyId, page) {
    const limit = 10
    const { count, rows } = await db.Job.findAndCountAll({
        where: { company_id: companyId },
        limit: limit,
        offset: (page - 1) * limit,
        attributes: ['id', 'title', 'status','country', 'state', 'city', 'applications_count']
    })

    if(count === 0) return { count: 0, amountPages: 0, page: page, rows: []}

    return { count: count, amountPages: Math.ceil(count / limit), page: page, rows: rows }
}