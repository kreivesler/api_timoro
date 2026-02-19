const express = require('express')
const router = express.Router()

const asaasAuth = require('../middlewares/asaasAuth.middleware')
const webhook = require('../controllers/asaas/asaas.controller')

router.post('/webhook/asaas', asaasAuth, webhook)

module.exports = router