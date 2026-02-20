const { subscriptionWebhook } = require('../../services/asaas/webhook.service')

module.exports = async (req, res, next) => {
    try{
        await subscriptionWebhook(req.body)

        return res.status(200).send()
    }catch(err){
        console.error('Subscription webhook error:', err)
        return res.status(200).send()
    }
}