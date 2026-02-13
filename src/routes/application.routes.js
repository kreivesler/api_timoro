const express = require('express')
const router = express.Router()

const create = require('../controllers/application/create.controller')
const count = require('../controllers/application/count.controller')
const list = require('../controllers/application/list.controller')

router.post('/', create)
router.get('/:jobId', count)
router.get('/:jobId/:page', list)

module.exports = router