const express = require('express')
const router = express.Router()

const validate = require('../middlewares/validate.middleware')
const schema = require('../schemas/user.schema')

const create = require('../controllers/user/create.controller')
const getById = require('../controllers/user/getById.controller')
const update = require('../controllers/user/update.controller')
const remove = require('../controllers/user/delete.controller')
const list = require('../controllers/user/list.controller')

router.post('/', validate(schema.create), create)
router.get('/:page/:role', list)
router.get('/:id',validate(schema.getById), getById)
router.put('/:id', validate(schema.update), update)
router.delete('/:id',validate(schema.remove), remove)


module.exports = router
