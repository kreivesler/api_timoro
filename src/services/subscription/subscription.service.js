const db = require('../../models')


async function activatePlan(companyId) {
    const sub = await db.Subscription.finOne({ where: { company_id: companyId }})

    if(!sub) return

    await sub.update({
        status: 'active',
        started_at: new Date()
    })

    await db.Company.update(
        { plan_id: sub.plan_id },
        { where: { id: companyId }}
    )
}

async function downgradePlan(companyId) {
    const planFree = await db.Plan.findOne({ where: { name: 'plan free'}})

    await db.Company.update(
        { plan_id: planFree.id },
        { where: { id: companyId }}
    )

    await db.Subscription.update(
        { status: 'inactive' },
        { where: { company_id: companyId }}
    )
}

module.exports = { activatePlan, downgradePlan }