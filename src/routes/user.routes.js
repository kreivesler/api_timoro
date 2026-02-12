const express = require('express')
const router = express.Router()

const create = require('../controllers/user/create.controller')
const getById = require('../controllers/user/getById.controller')
const update = require('../controllers/user/update.controller')
const remove = require('../controllers/user/delete.controller')
const list = require('../controllers/user/list.controller')
const login = require('../controllers/user/login.controller')

router.post('/users', create)
router.get('/users/:id', getById)
router.put('/users/:id', update)
router.delete('/users/:id', remove)
router.get('/users/:page/:role', list)
router.post('/login', login)

module.exports = router
