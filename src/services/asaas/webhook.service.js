const db = require('../../models')
const paymentService = require('../asaas/payment.service')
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

    await paymentService(data.event, payment)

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

        if(data.subscription.status === 'ACTIVE' && subDb.user_id) {
            await db.User.update(
                { is_premium: true, last_ai_usage_date: null, ai_daily_usage: 0 },
                { where: { id: subDb.user_id } }
            )
        }
    } 

    if(
        data.event === 'SUBSCRIPTION_INACTIVATED' || 
        data.event === 'SUBSCRIPTION_DELETED'
    ){
        console.log('[WEBHOOK][SUBSCRIPTION] Update subscription:', {
            companyId: subDb.company_id,
            userId: subDb.user_id,
            subscriptionId: subDb.id,
            event: data.event
        })

        await subDb.update({ status: data.subscription.status })

        if(subDb.user_id) {
            await db.User.update(
                { is_premium: false },
                { where: { id: subDb.user_id } }
            )
        }
    }

    await db.Event.create({ event_id: data.id, event: data.event })

    console.log('[WEBHOOK][SUBSCRIPTION] Event processed successfully:', data.id)

    return
}


module.exports = { handleAsaasWebhook, subscriptionWebhook }