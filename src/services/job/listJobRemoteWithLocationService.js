const db = require('../../models')

module.exports = async function listJobRemoteWithLocationService(data,page) {
    const limit = 10

    const { count, rows } = await db.Job.findAndCountAll({
        where: { remote: true, status: 'open'},
        limit: limit,
        offset: (page - 1) * limit,
        includes: [{ ...data }]
    })

    if(count === 0){
        return { count: 0, countPages: 0, page: page, rows: []}
    }

    return { count: count, countPages: Math.ceil(count / limit), page: page, rows: rows }
}