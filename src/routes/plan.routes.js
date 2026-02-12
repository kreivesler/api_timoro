const express = require('express')
const router = express.Router()

const create = require('../controllers/plan/create.controller')
const getById = require('../controllers/plan/getById.controller')
const update = require('../controllers/plan/update.controller')
const remove = require('../controllers/plan/delete.controller')
const list = require('../controllers/plan/list.controller')

router.post('/', create)
router.get('/:id', getById)
router.put('/:id', update)
router.delete('/:id', remove)
router.get('/p/:page', list)

module.exports = router