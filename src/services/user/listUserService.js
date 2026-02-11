const { where } = require('sequelize')
const db = require('../../models')

module.exports = async function listUserService(page, role) {
    const limit = 10

    const { count, rows } = await db.User.findAndCountAll({
        where: { role: role},
        limit: limit,
        offset: (page - 1) * limit,
        attributes: [{ exclude: ['password']}]
    })

    if(count === 0){
        return { count: 0, amountPages: 0, page: page, rows: []}
    }

    return { count: count, amountPages: Math.ceil(count / limit), page: page, rows: rows}
}