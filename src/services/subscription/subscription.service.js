const db = require('../../models')
const status = {
    active: 'ACTIVE',
    expired: 'EXPIRED',
    inactive: 'INACTIVE'
}
const FREE_PLAN_ID = process.env.FREE_PLAN_ID

async function activatePlan(payment) {
    const sub = await db.Subscription.findByPk(payment.externalReference)

    if(!sub) return

    if(sub.status !== status.active){
        await sub.update({ status: status.active})
    }

    await db.Company.update(
        { plan_id: sub.plan_id },
        { where: { id: sub.company_id }}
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