const express = require('express')
const router = express.Router()

const create = require('../controllers/job/create.controller')
const getById = require('../controllers/job/getById.controller')
const update = require('../controllers/job/update.controller')
const remove = require('../controllers/job/delete.controller')
const count = require('../controllers/job/count.controller')
const list = require('../controllers/job/list.controller')
const search = require('../controllers/job/search.controller')

router.post('/', create)
router.get('/search', search)
router.get('/:id', getById)
router.put('/:id', update)
router.delete('/:id', remove)
router.get('/', count)
router.get('/:id/:page', list)

module.exports = router