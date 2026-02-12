const express = require('express')
const router = express.Router()

const create = require('../controllers/skill/create.controller')
const getById = require('../controllers/skill/getById.controller')
const update = require('../controllers/skill/update.controller')
const remove = require('../controllers/skill/delete.controller')
const list = require('../controllers/skill/list.controller')

router.post('/skills', create)
router.get('/skills/:id', getById)
router.put('/skills/:id', update)
router.delete('/skills/:id', remove)
router.get('/skills/:page', list)

module.exports = router