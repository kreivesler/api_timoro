const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth.middleware')
const role = require('../middlewares/role.middleware')

const create = require('../controllers/plan/create.controller')
const getById = require('../controllers/plan/getById.controller')
const update = require('../controllers/plan/update.controller')
const remove = require('../controllers/plan/delete.controller')
const list = require('../controllers/plan/list.controller')

router.post('/', auth, role({ userTypes: ['admin_global']}), create)
router.get('/p/:page', auth, role({ userTypes: ['company','admin_global'], companyRoles: ['owner']}), list)
router.get('/:id', auth, role({ userTypes: ['admin_global','company'], companyRoles: ['owner']}), getById)
router.put('/:id', auth, role({ userTypes: ['admin_global']}), update)
router.delete('/:id', auth, role({ userTypes: ['admin_global']}), remove)


module.exports = router