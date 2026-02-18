const express = require('express')
const router = express.Router()

const validate = require('../middlewares/validate.middleware')
const schema = require('../schemas/cv.schema')

const create = require('../controllers/cv/create.controller')
const getById = require('../controllers/cv/getById.controller')
const update = require('../controllers/cv/update.controller')
const remove = require('../controllers/cv/delete.controller')
const search = require('../controllers/cv/search.controller')

router.post('/', validate(schema.create), create)
router.get('/search', validate(schema.search), search)
router.get('/:id', validate(schema.getById), getById)
router.put('/:id', validate(schema.update), update)
router.delete('/:id', validate(schema.remove), remove)


module.exports = router