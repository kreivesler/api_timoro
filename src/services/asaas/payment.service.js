const asaas = require('../asaas/asaas.client')
const { verifyPayment, createPayment, updatePayment } = require('../payment/payment.service')

const updateCompanyPlan = require('../plan/plan.service')

module.exports = async function paymentService(event, payment) {
        switch(data.event){
            case 'PAYMENT_CREATED':
               await createPayment(payment)
            break
            case 'PAYMENT_CONFIRMED':
                await updateCompanyPlan(payment)
            break
            case 'PAYMENT_RECEIVED':

            break
            case 'PAYMENT_OVERDUE':

            break
            case 'PAYMENT_REFUNDED': 

            break
        }
}