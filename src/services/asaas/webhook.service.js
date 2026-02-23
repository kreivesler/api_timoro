const db = require('../../models')
const { activatePlan, downgradePlan } = require('../subscription/subscription.service')
const { createPayment, updatePayment } = require('../payment/payment.service')
const FREE_PLAN_ID = process.env.FREE_PLAN_ID

async function handleAsaasWebhook(data) {
    const payment = data.payment
    const eventDb = await db.Event.findOne({ 
        where: { event_id: data.id}
    })

    if(eventDb) {
        console.log('[WEBHOOK][PAYMENT] Event already processed: ', data.id)
        return
    }

    switch(data.event){
        case 'PAYMENT_CREATED':
            await createPayment(payment)
        break
        case 'PAYMENT_CONFIRMED':
            await updatePayment(payment)
            await activatePlan(payment) //por enquanto estou aqui <<<
        break
        case 'PAYMENT_RECEIVED':
            await updatePayment(payment)
        break
        case 'PAYMENT_OVERDUE':
            await updatePayment(payment)
        break
        case 'PAYMENT_REFUNDED': 
            await updatePayment(payment)
        break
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