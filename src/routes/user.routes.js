const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth.middleware')
const role = require('../middlewares/role.middleware')
const validate = require('../middlewares/validate.middleware')
const schema = require('../schemas/user.schema')

const create = require('../controllers/user/create.controller')
const getById = require('../controllers/user/getById.controller')
const update = require('../controllers/user/update.controller')
const remove = require('../controllers/user/delete.controller')
const list = require('../controllers/user/list.controller')

router.post('/', validate(schema.create), create)
router.get('/:page/:role', auth, list)
router.get('/:id', auth, validate(schema.getById), getById)
router.put('/:id', auth, validate(schema.update), update)
router.delete('/:id', auth, validate(schema.remove), remove)


module.exports = router
