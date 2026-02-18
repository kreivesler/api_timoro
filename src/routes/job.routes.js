const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth.middleware')
const role = require('../middlewares/role.middleware')
const validate = require('../middlewares/validate.middleware')
const schema = require('../schemas/job.schema')

const create = require('../controllers/job/create.controller')
const getById = require('../controllers/job/getById.controller')
const update = require('../controllers/job/update.controller')
const remove = require('../controllers/job/delete.controller')
const count = require('../controllers/job/count.controller')
const list = require('../controllers/job/list.controller')
const search = require('../controllers/job/search.controller')

router.post('/', auth, role('company'), validate(schema.create), create)
router.get('/search', auth, validate(schema.search), search)
router.get('/', auth, count)
router.get('/:id/:page', auth, validate(schema.listJobsPerCompany), list)
router.get('/:id', auth, validate(schema.getById), getById)
router.put('/:id', auth, role('company'), validate(schema.update), update)
router.delete('/:id', auth, role('company'), validate(schema.remove), remove)

module.exports = router