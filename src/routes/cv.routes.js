const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth.middleware')
const role = require('../middlewares/role.middleware')
const validate = require('../middlewares/validate.middleware')
const schema = require('../schemas/cv.schema')

const create = require('../controllers/cv/create.controller')
const getById = require('../controllers/cv/getById.controller')
const update = require('../controllers/cv/update.controller')
const remove = require('../controllers/cv/delete.controller')
const search = require('../controllers/cv/search.controller')

router.post('/', auth, role({ userTypes: ['candidate']}), validate(schema.create), create)
router.get('/search', auth, role({ userTypes: ['company'], companyRoles: ['recruiter','admin']}), validate(schema.search), search)
router.get('/:id', auth, role({ userTypes: ['candidate','company'], companyRoles: ['recruiter','admin']}), validate(schema.getById), getById)
router.put('/:id', auth, role({ userTypes: ['candidate']}), validate(schema.update), update)
router.delete('/:id', auth, role({ userTypes: ['candidate']}), validate(schema.remove), remove)


module.exports = router