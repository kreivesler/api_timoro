const db = require('../../models')
const AppError = require('../../utils/error.utils')
const { activePendingIssues } = require('../payment/payment.service')
const createSubscription = require('../subscription/create.service')
const { subscriptionAsaas, deleteSubscriptionAsaas, inativeSubscriptionAsaas } = require('../asaas/subscription.asaas.service')

module.exports = async function updateCompanyPlan(data) {

    const subDb = await db.Subscription.findOne({ where: { company_id: data.company_id, status: 'ACTIVE' }})

    if(!subDb){
        throw new AppError(`Subscription not found`, 404)
        return
    }

    const company = await db.Company.findByPk(subDb.company_id)

    if(!company){
        throw new AppError('Company not found', 404)
    }

    const pendingIssues = await activePendingIssues(company.id)

    if(pendingIssues === true){
        throw new AppError('Plan not updated, pending issues', 403)
        return
    }

    const plan = await db.Plan.findByPk(data.plan_id)

    if(!plan){
        throw new AppError('Plan not found', 404)
        return
    }

    await inativeSubscriptionAsaas(subDb.asaas_subscription_id)
    
    const newSubDb = await createSubscription(company.id, plan.id)

    if(!newSubDb){
        throw new AppError('Subscription not created', 400)
    }
    const subAsaas = await subscriptionAsaas(
        company.asaas_customer_id,
        data.billingType,
        plan.price,
        data.nextDueDate,
        data.cycle,
        plan.name,
        newSubDb.id
    )

    if(subAsaas){
        await newSubDb.update({ asaas_subscription_id: subAsaas.id })
    }

    return true

}