const db = require('../../models')

module.exports = async function listJobPerLocalNivelExperienceRemoteService(country, state, city, nivel, experience, remote, page) {
    const limit = 10

    const { count, rows } = await db.Job.findAndCountAll({
        where: { status: 'open', remote: remote},
        limit: limit,
        offset: (page - 1) * limit,
        include: [country, state, city, nivel, experience]
    })

    if(count === 0){
        return { count: 0, amountPages: 0, page: page, rows: [] }
    }

    return {
        count: count,
        amountPages: Math.ceil(count / limit),
        page: page,
        rows: rows
    }
}