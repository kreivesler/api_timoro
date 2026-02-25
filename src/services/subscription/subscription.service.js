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

    const paymentDb = await db.Payment.findOne({
        where: {
            status: 'RECEIVED',
            subscription_id: sub.id
        }
    })

    if(paymentDb){
        await db.Company.update(
            { plan_id: sub.plan_id },
            { where: { id: sub.company_id }}
        )
    }

    return true
}

async function downgradePlan(companyId) {

    await db.Company.update(
        { plan_id: FREE_PLAN_ID },
        { where: { id: companyId }}
    )

    return true
}

module.exports = { activatePlan, downgradePlan }