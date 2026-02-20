const { handleAsaasWebhook } = require('../../services/asaas/webhook.service')


module.exports = async (req, res, next) => {
    try{
        await handleAsaasWebhook(req.body)

        return res.status(200).send()
    }catch(err){
        console.error('Handle webhook error:', err)

        return res.status(200).send()
    }
}