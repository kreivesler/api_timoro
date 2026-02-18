const express = require('express')
const router = express.Router()

const validate = require('../middlewares/validate.middleware')
const schema = require('../schemas/job.schema')

const create = require('../controllers/job/create.controller')
const getById = require('../controllers/job/getById.controller')
const update = require('../controllers/job/update.controller')
const remove = require('../controllers/job/delete.controller')
const count = require('../controllers/job/count.controller')
const list = require('../controllers/job/list.controller')
const search = require('../controllers/job/search.controller')

router.post('/', validate(schema.create), create)
router.get('/search', validate(schema.search), search)
router.get('/', count)
router.get('/:id/:page', validate(schema.listJobsPerCompany), list)
router.get('/:id', validate(schema.getById), getById)
router.put('/:id', validate(schema.update), update)
router.delete('/:id', validate(schema.remove), remove)

module.exports = router