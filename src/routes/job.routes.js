const express = require('express')
const router = express.Router()

const create = require('../controllers/job/create.controller')
const getById = require('../controllers/job/getById.controller')
const update = require('../controllers/job/update.controller')
const remove = require('../controllers/job/delete.controller')
const count = require('../controllers/job/count.controller')
const list = require('../controllers/job/list.controller')
const search = require('../controllers/job/search.controller')

router.post('/jobs', create)
router.get('/jobs/:id', getById)
router.put('/jobs/:id', update)
router.delete('/jobs/:id', remove)
router.get('/jobs', count)
router.get('/jobs/:id/:page', list)
router.get('/jobs', search)

module.exports = router