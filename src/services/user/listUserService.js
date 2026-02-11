const { where } = require('sequelize')
const db = require('../../models')

module.exports = async function listUserService(data) {
    const limit = 10

    const { count, rows } = await db.User.findAndCountAll({
        where: { role: data.role },
        limit: limit,
        offset: (data.page - 1) * limit,
        attributes: [{ exclude: ['password']}]
    })

    if(count === 0){
        return { count: 0, amountPages: 0, page: data.page, rows: []}
    }

    return { count: count, amountPages: Math.ceil(count / limit), page: data.page, rows: rows}
}