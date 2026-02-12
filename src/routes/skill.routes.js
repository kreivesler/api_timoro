const express = require('express')
const router = express.Router()

const create = require('../controllers/skill/create.controller')
const getById = require('../controllers/skill/getById.controller')
const update = require('../controllers/skill/update.controller')
const remove = require('../controllers/skill/delete.controller')
const list = require('../controllers/skill/list.controller')

router.post('/', create)
router.get('/:page', list)
router.get('/:id', getById)
router.put('/:id', update)
router.delete('/:id', remove)

module.exports = router