const asaas = require('./asaas.client')

async function subscriptionAsaas(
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

async function deleteSubscriptionAsaas(subscriptionId) {
    const deletedSub = await asaas.delete(`/subscriptions/${subscriptionId}`)

    return deletedSub
}

async function inativeSubscriptionAsaas(subscriptionId) {
    const inativeSub = await asaas.put(`/subscription/${subscriptionId}`, {
        status: 'INACTIVE'
    })

    return inativeSub
}

async function activeSubscriptionAsaas(subscriptionId) {
        const activeSub = await asaas.put(`/subscription/${subscriptionId}`, {
        status: 'ACTIVE'
    })

    return activeSub
}

module.exports = { subscriptionAsaas, deleteSubscriptionAsaas, activeSubscriptionAsaas, inativeSubscriptionAsaas }