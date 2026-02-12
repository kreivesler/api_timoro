const express = require('express')
const router = express.Router()

const create = require('../controllers/experience/create.controller')
const getById = require('../controllers/experience/getById.controller')
const update = require('../controllers/experience/update.controller')
const remove = require('../controllers/experience/delete.controller')

router.post('/', create)
router.get('/:id', getById)
router.put('/:id', update)
router.delete('/:id', remove)

module.exports = router