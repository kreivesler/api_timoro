const db = require('../../models')
const { activatePlan, downgradePlan } = require('../subscription/subscription.service')
const FREE_PLAN_ID = process.env.FREE_PLAN_ID

async function handleAsaasWebhook(data) {
    const { event, payment } = data

    if(!payment) return

    const paymentRow = await db.Payment.findOne({ 
        where: { asaas_payment_id: payment.id }
    })

    if(!paymentRow) return

    if(paymentRow.status === event) return

    const map = {
        PAYMENT_CONFIRMED: 'paid',
        PAYMENT_RECEIVED: 'paid',
        PAYMENT_OVERDUE: 'overdue',
        PAYMENT_DELETED: 'canceled'
    }
    const priority = {
        pending: 0,
        overdue: 1,
        canceled: 2,
        paid: 3
    }

    const newStatus = map[event]
    if(!newStatus) return

    if(priority[newStatus] <= priority[paymentRow.status]){
        return
    }

    await paymentRow.update({ status: newStatus})

    if(newStatus === 'paid'){
        await activatePlan(paymentRow.company_id)
    }

    if(newStatus === 'overdue' || newStatus === 'canceled'){
        await downgradePlan(paymentRow.company_id)
    }
}

async function subscriptionWebhook(data) {
    const event = await db.Event.findOne({ 
        where: { event_id: data.id}
    })

    if(event) {
        console.log('[WEBHOOK][SUBSCRIPTION] Event already processed: ', data.id)
        return
    }
    const subDb = await db.Subscription.findByPk(data.externalReference)

    if(!subDb) {
        console.warn('[WEBHOOK][SUBSCRIPTION] Subscription not found:', data.externalReference)
        return
    }

    if(
        data.event === 'SUBSCRIPTION_CREATED' || 
        data.event === 'SUBSCRIPTION_UPDATED'
    ){
        await subDb.update({
            asaas_subscription_id: data.subscription.id,
            status: data.subscription.status
        })
    } 

    if(
        data.event === 'SUBSCRIPTION_INACTIVATED' || 
        data.event === 'SUBSCRIPTION_DELETED'
    ){
        console.log('[WEBHOOK][SUBSCRIPTION] Downgrade for FREE plan:', {
            companyId: subDb.company_id,
            subscriptionId: subDb.id,
            event: data.event
        })

        await subDb.update({ status: data.subscription.status })
        
        await db.Company.update({ plan_id: FREE_PLAN_ID }, { where: { id: subDb.company_id }})
    }

    await db.Event.create({ event_id: data.id, event: data.event })

    console.log('[WEBHOOK][SUBSCRIPTION] Event processed successfully:', data.id)

    return
}


module.exports = { handleAsaasWebhook, subscriptionWebhook }