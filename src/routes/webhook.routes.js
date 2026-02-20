const express = require('express')
const router = express.Router()

const asaasAuth = require('../middlewares/asaasAuth.middleware')
const webhookHandle = require('../controllers/asaas/handle.controller')
const webhookSub = require('../controllers/asaas/subscription.controller')

router.post('/asaas/payments', asaasAuth, webhookHandle)
router.post('/asaas/subscriptions', asaasAuth, webhookSub)

module.exports = router