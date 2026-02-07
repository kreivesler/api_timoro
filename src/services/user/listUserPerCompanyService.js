const db = require('../../models')

module.exports = async function listUserPerCompanyService(page) {
    const LIMIT = 20
    const { count, rows } = await db.User.findAndCountAll({
        where: { role: 'company'},
        limit: LIMIT,
        offset: (page - 1) * LIMIT,
        include: [
            {
                model: db.Company,
                attributes: ['id', 'name']
            }
        ]
    })

    if(count === 0){
        return {
            amount: 0,
            amountPages: 0,
            page,
            rows: []
        }
    }

    const users = rows.map((u)=> ({ id: u.id, name: u.name, email: u.email, phone_number: u.phone_number, company: u.company }))

    return {
        amount: count,
        amountPages: Math.ceil(count / LIMIT),
        page: page,
        rows: users
    }
}