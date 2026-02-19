const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth.middleware')
const role = require('../middlewares/role.middleware')

const create = require('../controllers/experience/create.controller')
const getById = require('../controllers/experience/getById.controller')
const update = require('../controllers/experience/update.controller')
const remove = require('../controllers/experience/delete.controller')

router.post('/', auth, role({ userTypes: ['candidate']}), create)
router.get('/:id', auth, role({ userTypes: ['candidate','company'], companyRoles: ['recruiter','admin']}), getById)
router.put('/:id', auth, role({ userTypes: ['candidate']}), update)
router.delete('/:id', auth, role({ userTypes: ['candidate']}), remove)

module.exports = router