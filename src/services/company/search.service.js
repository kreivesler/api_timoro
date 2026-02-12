const db = require('../../models')
const { Op } = require('sequelize')

module.exports = async function searchCompany(filters) {
    const where = {}

    if(filters.name) where.name = { [Op.iLike]: `%${filters.name}%`}
    if(filters.cnpj) where.cnpj = filters.cnpj

    const result = await db.Company.findAll({ where, attributes: ['id', 'name'] })

    return result
}