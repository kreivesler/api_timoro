const asaas = require('../asaas/asaas.client')

module.exports = async function getQrCodePix(paymentId) {
    const qrCodePix = await asaas.get(`/payments/${paymentId}/pixQrCode`)

    return qrCodePix
}