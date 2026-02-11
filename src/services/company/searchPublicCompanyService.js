const db = require('../../models')
const { Op } = require('sequelize')

module.exports = async function searchPublicCompanyService(filters) {
    const where = {}

    if(filters.name) where.name = { [Op.iLike]: `%${filters.name}%`}
    if(filters.cnpj) where.cnpj = filters.cnpj

    const result = await db.Company.findMany({ where, attributes: ['id', 'name'] })

    if(result === 0) return []

    return result
}