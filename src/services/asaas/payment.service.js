const asaas = require('../asaas/asaas.client')

module.exports = async function createPayment({ 
    customerId,
    value,
    description,
    dueDate,
    billingType // "BOLETO" or "PIX"
}) {
    const payload = {
        customer: customerId,
        billingType,
        value,
        description
    }

    if(billingType === "BOLETO"){
        payload.dueDate = dueDate
    }

    const { data } = await asaas.post('/payments', payload)

    return data
}