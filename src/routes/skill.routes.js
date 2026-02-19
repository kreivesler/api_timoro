const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth.middleware')
const role = require('../middlewares/role.middleware')

const create = require('../controllers/skill/create.controller')
const getById = require('../controllers/skill/getById.controller')
const update = require('../controllers/skill/update.controller')
const remove = require('../controllers/skill/delete.controller')
const list = require('../controllers/skill/list.controller')

router.post('/', auth, role({ userTypes: ['admin_global']}), create)
router.get('/:page', auth, role({ userTypes: ['admin_global','candidate','company'], companyRoles: ['recruiter','admin']}),list)
router.get('/:id', auth, role({ userTypes: ['candidate','company','admin_global'], companyRoles: ['recruiter','admin']}), getById)
router.put('/:id', auth, role({ userTypes: ['admin_global']}), update)
router.delete('/:id', auth, role({ userTypes: ['admin_global']}), remove)

module.exports = router