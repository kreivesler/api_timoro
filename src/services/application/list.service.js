const db = require('../../models')

module.exports = async function listCandidatesPerJob(jobId, page) {
    const limit = 10
    const { count, rows } = await db.Application.findAndCountAll({
        where: { job_id: jobId },
        limit: limit,
        offset: (page - 1) * limit,
        include: [
            { model: db.User, attributes: ['id', 'name', 'email', 'phone_number', 'city']},
            { model: db.Cv, attributes: ['id']}
        ],
        attributes: []
    })

    if(count === 0)return { count: 0, amountPages: 0, page: page, rows: [] }

    return { count: count, amountPages: Math.ceil(count / limit), page: page, rows: rows }
}