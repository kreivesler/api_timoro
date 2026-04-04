const asaas = require('../asaas/asaas.client')
const { verifyPayment, createPayment, updatePayment, confirmAndUpgradePlan } = require('../payment/payment.service')

module.exports = async function paymentService(event, payment) {
        switch(event){
            case 'PAYMENT_CREATED':
               await createPayment(payment)
            break
            case 'PAYMENT_CONFIRMED':
                await confirmAndUpgradePlan(payment)
            break
            case 'PAYMENT_RECEIVED':
                await confirmAndUpgradePlan(payment)
            break
            case 'PAYMENT_OVERDUE':
                await updatePayment(payment)
            break
            case 'PAYMENT_REFUNDED': 
                await updatePayment(payment)
            break
            case 'PAYMENT_DELETED':
                await updatePayment(payment)
            break
        }
}