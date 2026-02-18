const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth.middleware')
const role = require('../middlewares/role.middleware')

const create = require('../controllers/plan/create.controller')
const getById = require('../controllers/plan/getById.controller')
const update = require('../controllers/plan/update.controller')
const remove = require('../controllers/plan/delete.controller')
const list = require('../controllers/plan/list.controller')

router.post('/', auth, role('admin'), create)
router.get('/:id', auth, getById)
router.put('/:id', auth, role('admin'), update)
router.delete('/:id', auth, role('admin'), remove)
router.get('/p/:page', auth, list)

module.exports = router