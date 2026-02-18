const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth.middleware')
const role = require('../middlewares/role.middleware')
const validate = require('../middlewares/validate.middleware')
const schema = require('../schemas/company.schema')

const create = require('../controllers/company/create.controller')
const getById = require('../controllers/company/getById.controller')
const update = require('../controllers/company/update.controller')
const remove = require('../controllers/company/delete.controller')
const count = require('../controllers/company/count.controller')
const search = require('../controllers/company/search.controller')

router.post('/', auth, role('company'), validate(schema.create), create)
router.get('/count',auth, count)
router.get('/search', auth, role('candidate'), validate(schema.search), search)
router.get('/:id', auth, validate(schema.getById), getById)
router.put('/:id', auth, role('company'), validate(schema.update), update)
router.delete('/:id', auth, role('company'), validate(schema.remove), remove)

module.exports = router