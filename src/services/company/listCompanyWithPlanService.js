const db = require('../../models')

module.exports = async function listCompanyWithPlanService(page) {
    const limit = 20

    const { count, rows } = await db.Company.findAndCountAll({
        limit: limit,
        offset: (page - 1) * limit,
        includes: [{ module: db.Plan }]
    })

    const companies = rows.map((c)=>({id: c.id, name: c.name, cnpj: c.cnpj, phone_number: c.phone_number, email: c.email, website: c.website, plan: c.plan.name }))

    if(count === 0){
        return { count: 0, countPages: 0, page: page, rows: 0 }
    }

    return { count: count, countPages: Math.ceil(count / limit), page: page, rows: companies }
}