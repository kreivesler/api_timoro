const express = require('express')
const router = express.Router()

const validate = require('../middlewares/validate.middleware')
const schema = require('../schemas/company.schema')

const create = require('../controllers/company/create.controller')
const getById = require('../controllers/company/getById.controller')
const update = require('../controllers/company/update.controller')
const remove = require('../controllers/company/delete.controller')
const count = require('../controllers/company/count.controller')
const search = require('../controllers/company/search.controller')

router.post('/',validate(schema.create), create)
router.get('/count', count)
router.get('/search',validate(schema.search), search)
router.get('/:id',validate(schema.getById), getById)
router.put('/:id',validate(schema.update), update)
router.delete('/:id',validate(schema.remove), remove)

module.exports = router