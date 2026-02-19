const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth.middleware')
const role = require('../middlewares/role.middleware')

const create = require('../controllers/cvskill/create.controller')
const getById = require('../controllers/cvskill/getById.controller')
const update = require('../controllers/cvskill/update.controller')
const remove = require('../controllers/cvskill/delete.controller')
const list = require('../controllers/cvskill/list.controller')

router.post('/', auth, role({ userTypes: ['candidate']}), create)
router.get('/:cvId/:page', auth, role({ userTypes: ['candidate','company'], companyRoles: ['recruiter','admin']}),list)
router.get('/:id', auth, role({ userTypes: ['candidate','company'], companyRoles: ['recruiter','admin']}), getById)
router.put('/:id', auth, role({ userTypes: ['candidate']}), update)
router.delete('/:id', auth, role({ userTypes: ['candidate']}), remove)

module.exports = router