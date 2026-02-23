const db = require('../../models')

async function createPayment(payment) {
    const subDb = await db.Subscription.findByPk(payment.externalReference)

    const paymentDb =  await db.Payment.create({
        company_id: subDb.company_id,
        subscription_id: subDb.id,
        asaas_payment_id: payment.id,
        value: payment.value,
        status: payment.status,
        due_date: payment.dueDate,
        invoice_url: payment.invoiceUrl,
        bank_slip_url: payment.bankSlipUrl,
        billing_type: payment.billingType
    })

    return paymentDb
}

async function updatePayment(payment) {
    await db.Payment.update({ status: payment.status}, { where: { asaas_payment_id: payment.id }})

    return true
}

module.exports = { createPayment, updatePayment }