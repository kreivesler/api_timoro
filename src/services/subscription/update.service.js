const db = require('../../models')
const AppError = require('../../utils/error.utils')
const subscriptionAsaas = require('../asaas/subscription.service')
const dueDate = require('../../utils/dueDate.utils')

module.exports = async function updateSubscription(companyId, planId, billingType, cycle) {
    const company = await db.Company.findByPk(companyId)

    if(!company) throw new AppError('Company not found', 404)
    
    const plan = await db.Plan.findByPk(planId)

    if(!plan) throw new AppError('Plan not found', 404)
    
    const subDb = await db.Subscription.findOne({ 
        where: { company_id: company.id }
    })

    const nextDueDate = dueDate()
    const subAsaas = await subscriptionAsaas(
        company.asaas_customer_id,
        billingType,
        plan.price,
        nextDueDate,
        cycle,
        plan.name,
        subDb.id
    )

    await subDb.update({
        plan_id: plan.id,
        value: subAsaas.value,
        status: 'PENDING',
        cycle: subAsaas.cycle,
    })

    return subDb
}