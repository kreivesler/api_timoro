const db = require('../../models')
const { Op } = require('sequelize')

module.exports = async function searchJob(filters) {
    const limit = 10
    const where = {}

    if(filters.title) where.title = { [Op.iLike]: `%${filters.title}%`}
    if(filters.companyId) where.company_id = filters.companyId
    if(filters.status) where.status = filters.status || 'open'
    if(filters.country) where.country = filters.country
    if(filters.city) where.city = filters.city
    if(filters.remote) where.remote = filters.remote
    if(filters.experience) where.experience = filters.experience
    if(filters.nivel) where.nivel = filters.nivel


    const { count, rows } = await db.Job.findAndCountAll({
        where,
        limit: limit,
        offset: (filters.page - 1) * limit,
        distinct: true,
        include: [{ model: db.Company, attributes: []}],
        order: [['created_at', 'DESC']],
        attributes: { exclude: [ 'createdAt', 'updatedAt', 'description', 'nivel', 'status', 'published_at', 'applications_count', 'expires_at']}
    })

    if(count === 0){
        return { count: 0, amountPages: 0, page: filters.page, rows: []}
    }

    return {
        count: count,
        amountPages: Math.ceil(count / limit),
        page: filters.page,
        rows: rows
    }
}