const express = require('express')
const router = express.Router()

const create = require('../controllers/application/create.controller')

router.post('/applications', create)

module.exports = router