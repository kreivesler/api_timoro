const db = require('../../models')
const { activatePlan, downgradePlan } = require('../subscription/subscription.service')

module.exports = async function handleAsaasWebhook(data) {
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