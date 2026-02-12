const db = require('../../models')

module.exports = async function listUser(page, role) {
    const limit = 10

    const { count, rows } = await db.User.findAndCountAll({
        where: { role: role},
        limit: limit,
        offset: (page - 1) * limit,
        attributes: { exclude: ['password', 'created_at', 'updated_at', 'cpf', 'address', 'district']}
    })

    if(count === 0){
        return { count: 0, amountPages: 0, page: page, rows: []}
    }

    return { count: count, amountPages: Math.ceil(count / limit), page: page, rows: rows}
}