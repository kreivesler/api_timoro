const asaas = require('../asaas/asaas.client')

module.exports = async function subscriptionAsaas(
    customer,
    billingType,
    value,
    nextDueDate,
    cycle,
    description,
    externalReference
) {
    const data = {
        customer,
        billingType,
        value,
        nextDueDate,
        cycle,
        description,
        fine: {
            value: 2,
            type: 'FIXED'
        },
        interest: {value: 1.05},
        externalReference
    }
    const subscription = await asaas.post('/subscriptions', data)

    return {
        object: subscription.object,
        id: subscription.id,
        dateCreated: subscription.dateCreated,
        customer: subscription.customer,
        billingType: subscription.billingType,
        cycle: subscription.cycle,
        value: subscription.value,
        nextDueDate: subscription.nextDueDate,
        status: subscription.status,
        externalReference: subscription.externalReference
    }
}