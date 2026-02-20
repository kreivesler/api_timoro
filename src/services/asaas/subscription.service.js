const asaas = require('../asaas/asaas.client')

module.exports = async function subscriptionAsaas({
    customer,
    billingType,
    value,
    nextDueDate,
    cycle,
    description
}) {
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
        interest: {value: 1.05}
    }
    const subscription = await asaas.post('/subscriptions', data)

    return subscription
}