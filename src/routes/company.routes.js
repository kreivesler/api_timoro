const express = require('express')
const router = express.Router()

const create = require('../controllers/company/create.controller')
const getById = require('../controllers/company/getById.controller')
const update = require('../controllers/company/update.controller')
const remove = require('../controllers/company/delete.controller')
const count = require('../controllers/company/count.controller')
const search = require('../controllers/company/search.controller')

router.post('/companies', create)
router.get('/companies/:id', getById)
router.put('/companies/:id', update)
router.delete('/companies/:id', remove)
router.get('/companies', count)
router.get('/companies', search)

module.exports = router