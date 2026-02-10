const db = require('../../models')

module.exports = async function listJobPerCompanyService(companyId, page) {
    const limit = 10

    const { count, rows } = await db.Job.findAndCountAll({
        where: { company_id: companyId },
        limit: limit,
        offset: (page - 1) * limit
    })

    if(count === 0){
        return { count: 0, countPages: 0, page: page, rows: []}
    }

    return { count: count, countPages: Math.ceil(count / limit), page: page, rows: rows }
}