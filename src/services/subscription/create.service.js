const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function createSubscription(companyId, planId) {

    const plan = await db.Plan.findByPk(planId)

    const subDb = await db.Subscription.create({
        company_id: companyId,
        plan_id: plan.id,
        value: plan.price,
        status: 'inactive'
    })

    return subDb    

}