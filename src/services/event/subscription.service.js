const db = require('../../models')

module.exports = async function registerSubscription(id, event, subscription) {
    const eventExists = await db.Event.findOne({
        where: { event_id: id},
    })

    if(eventExists) return

    const subDb = await db.Subscription.findOne({
        where: { asaas_subscription_id: subscription.id }
    })

    
}