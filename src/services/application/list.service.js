const db = require('../../models')

module.exports = async function listCandidatesPerJob(jobId, page) {
    const limit = 10
    const { count, rows } = await db.Application.findAndCountAll({
        where: { job_id: jobId },
        limit: limit,
        offset: (page - 1) * limit,
        include: [
            { 
                model: db.User, 
                attributes: ['id', 'name', 'email', 'phone_number', 'city'],
                include: { model: db.Cv, attributes: ['id']}
            }
        ],
        attributes: []
    })

    if(count === 0)return { count: 0, amountPages: 0, page: page, rows: [] }

    const candidates = rows.map(i =>({ 
        id: i.User.id, 
        name: i.User.name, 
        email: i.User.email, 
        phone_number: i.User.phone_number, 
        city: i.User.city, 
        cv_id: i.User.Cv.id 
    }))
    return { count: count, amountPages: Math.ceil(count / limit), page: page, rows: candidates }
}