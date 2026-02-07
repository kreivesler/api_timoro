const db = require('../../models')
const AppError = require('../../utils/appError')


module.exports = async function listUserPerCompanyService(page) {
    const LIMIT = 20
    const { count, rows } = await db.User.findAndCountAll({
        where: { role: 'company'},
        limit: LIMIT,
        offset: (page - 1) * LIMIT
    })

    if(count === 0){
        throw new AppError('List not found', 404)
    }

    return {
        amount: count,
        amountPages: Math.ceil(count / LIMIT),
        page: page,
        rows: rows
    }
}