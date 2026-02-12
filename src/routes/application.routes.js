const express = require('express')
const router = express.Router()

const create = require('../controllers/application/create.controller')
const count = require('../controllers/application/count.controller')

router.post('/', create)
router.get('/:jobId', count)

module.exports = router