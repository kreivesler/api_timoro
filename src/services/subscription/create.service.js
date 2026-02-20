const db = require('../../models')
const AppError = require('../../utils/error.utils')
const subscriptionAsaas = require('../asaas/subscription.service')
const generateDueDate = require('../../utils/dueDate.utils')

module.exports = async function createSubscription({
    companyId,
    planId,
    cycle,
    billingType
}) {
    const company = await db.findByPk(companyId)
    if(!company) {
        throw new AppError('Company not found', 404)
        return
    }

    const plan = await db.findByPk(planId)
    if(!plan) {
        throw new AppError('Plan not found', 404)
        return
    }

    let subscription = await db.Subscription.findOne({ where: { company_id: company.id }})

    if(subscription) return subscription

    const dueDate = generateDueDate()

    const subAsaas = await subscriptionAsaas({
        customer: company.asaas_customer_id,
        billingType: billingType,
        value: plan.price,
        cycle: cycle,
        nextDueDate: dueDate,
        description: plan.name
    })

    if(!subAsaas){
        throw new AppError('Subscription not created', 400)
    }

    return true

}