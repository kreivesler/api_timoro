const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth.middleware')
const role = require('../middlewares/role.middleware')

const create = require('../controllers/cvskill/create.controller')
const getById = require('../controllers/cvskill/getById.controller')
const update = require('../controllers/cvskill/update.controller')
const remove = require('../controllers/cvskill/delete.controller')
const list = require('../controllers/cvskill/list.controller')

router.post('/', auth, role('candidate'), create)
router.get('/:cvId/:page', auth, list)
router.get('/:id', auth, getById)
router.put('/:id', auth, role('candidate'), update)
router.delete('/:id', auth, role('candidate'), remove)

module.exports = router