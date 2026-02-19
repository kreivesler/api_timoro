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

router.post('/', role({ userTypes: ['viewer','company'], companyRoles: ['owner','admin']}),validate(schema.create), create)
router.get('/:page/:role', auth, role({ userTypes: ['company'], companyRoles: ['owner','admin']}), list)
router.get('/:id', auth, role({ userTypes: ['company','admin_global', 'candidate'], companyRoles: ['admin','recruiter','owner']}),validate(schema.getById), getById)
router.put('/:id', auth, role({ userTypes: ['candidate','company','admin_global'], companyRoles: ['owner', 'admin', 'recruiter']}), validate(schema.update), update)
router.delete('/:id', auth, role({ userTypes: ['admin_global','company'], companyRoles: ['owner','admin']}),validate(schema.remove), remove)


module.exports = router
