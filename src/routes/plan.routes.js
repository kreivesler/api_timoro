const express = require('express')
const router = express.Router()

const create = require('../controllers/plan/create.controller')
const getById = require('../controllers/plan/getById.controller')
const update = require('../controllers/plan/update.controller')
const remove = require('../controllers/plan/delete.controller')
const list = require('../controllers/plan/list.controller')

router.post('/plans', create)
router.get('/plans/:id', getById)
router.put('/plans/:id', update)
router.delete('/plans/:id', remove)
router.get('/plans/:page', list)

module.exports = router