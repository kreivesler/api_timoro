const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth.middleware')
const role = require('../middlewares/role.middleware')

const create = require('../controllers/skill/create.controller')
const getById = require('../controllers/skill/getById.controller')
const update = require('../controllers/skill/update.controller')
const remove = require('../controllers/skill/delete.controller')
const list = require('../controllers/skill/list.controller')

router.post('/', auth, role('admin'), create)
router.get('/:page', auth, list)
router.get('/:id', auth, getById)
router.put('/:id', auth, role('admin'), update)
router.delete('/:id', auth, role('admin'), remove)

module.exports = router