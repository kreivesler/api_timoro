module.exports = function asaasAuth(req, res, next){
    const token = req.headers["asaas-access-token"]

    if(!token) return res.status(401).send()

    if(token !== process.env.ASAAS_WEBHOOK_SUBSCRIPTION_TOKEN || token !== process.env.ASAAS_WEBHOOK_PAYMENT_TOKEN){
        return res.status(403)
    }

    next()
}