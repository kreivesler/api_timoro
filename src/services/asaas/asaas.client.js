const axios = require('axios')

const asaasUrl = process.env.ASAAS_URL
const asaasToken = process.env.ASAAS_TOKEN

const asaas = axios.create({
    baseURL: asaasUrl,
    headers: {
        access_token: asaasToken,
        "Content-Type": "application/json",
        "User-Agent": "timoro_talent",
    }
})

module.exports = asaas