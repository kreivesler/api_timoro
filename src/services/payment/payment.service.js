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

async function verifyPayment(payment) {

    const subDb = await db.Subscription.findByPk(payment.externalReference)

    if(!subDb){
        console.error('[WEBHOOK][PAYMENT] Subscription not found', payment.externalReference)
        return
    }
    
    const result = await db.Payment.findOne({
        where: {
            asaas_payment_id: payment.id,
            subscription_id: payment.externalReference,
            status: payment.status,
            created_at: payment.dateCreated
        }
    })

    if (!result){
        await createPayment(payment)
    }

    return true
}

async function activePendingIssues(companyId) {
    const pendingIssues = await db.Payment.findAll({
        where: {
            status: 'PENDING',
            company_id: companyId
        }
    })

    if(pendingIssues.length > 0)return true

    return false
}

module.exports = { createPayment, updatePayment, verifyPayment, activePendingIssues }