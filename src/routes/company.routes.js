const express = require('express')
const router = express.Router()

const create = require('../controllers/company/create.controller')
const getById = require('../controllers/company/getById.controller')
const update = require('../controllers/company/update.controller')
const remove = require('../controllers/company/delete.controller')
const count = require('../controllers/company/count.controller')
const search = require('../controllers/company/search.controller')

router.post('/', create)
router.get('/count', count)
router.get('/search', search)
router.get('/:id', getById)
router.put('/:id', update)
router.delete('/:id', remove)

module.exports = router