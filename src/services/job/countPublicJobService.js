const db = require('../../models')
const { Op } = require('sequelize')

module.exports = async function countPublicJobService(filters) {
    const where = {}

    if(filters.status) where.status = filters.status
    if(filters.country) where.country = filters.country
    if(filters.state) where.state = filters.state
    if(filters.city) where.city = filters.city
    if(filters.nivel) where.nivel = filters.nivel
    if(filters.experience) where.experience = filters.experience
    if(filters.companyId) where.company_id = Number(filters.companyId)
    if(filters.title) where.title = { [Op.iLike]: `%${filters.title}%`}
    if(filters.remote) where.remote = filters.remote

    return await db.Job.count({ where })
}