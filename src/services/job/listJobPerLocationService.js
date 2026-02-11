const db = require('../../models')

module.exports = async function listJobPerLocationService(country, state, city, page) {
    const limit = 10
    const { count, rows } = await db.Jobs.findAndCountAll({
        where: { status: 'open'},
        limit: limit,
        offset: (page - 1) * limit,
        include: [country, state, city]
    })

    if(count === 0){
        return { count: 0, countPages: 0, page: page, rows: []}
    }


    return { count: count, countPages: Math.ceil(count / limit), page: page, rows: rows }
}