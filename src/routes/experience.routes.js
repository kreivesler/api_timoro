const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth.middleware')
const role = require('../middlewares/role.middleware')

const create = require('../controllers/experience/create.controller')
const getById = require('../controllers/experience/getById.controller')
const update = require('../controllers/experience/update.controller')
const remove = require('../controllers/experience/delete.controller')

router.post('/', auth, role('candidate'), create)
router.get('/:id', auth, getById)
router.put('/:id', auth, role('candidate'), update)
router.delete('/:id', auth, role('candidate'), remove)

module.exports = router