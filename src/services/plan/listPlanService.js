const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function listPlanService(page) {
    const limit = 20

    const { count, rows } = await db.Plan.findAndCountAll({
        offset: (page - 1) * limit,
        limit: limit
    })

    if(count === 0){
        return { count: 0, countPages: 0, page: page, rows: []}
    }

    return { count: count, countPages: Math.ceil(count / limit), page: page, rows: rows }
}