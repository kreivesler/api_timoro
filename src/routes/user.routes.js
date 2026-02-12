const express = require('express')
const router = express.Router()

const create = require('../controllers/user/create.controller')
const getById = require('../controllers/user/getById.controller')
const update = require('../controllers/user/update.controller')
const remove = require('../controllers/user/delete.controller')
const list = require('../controllers/user/list.controller')
const login = require('../controllers/user/login.controller')

router.post('/', create)
router.get('/:page/:role', list)
router.post('/login', login)
router.get('/:id', getById)
router.put('/:id', update)
router.delete('/:id', remove)


module.exports = router
