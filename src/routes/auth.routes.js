const express = require('express')
const router = express.Router()

const validate = require('../middlewares/validate.middleware')
const schema = require('../schemas/auth.schema')

const login = require('../controllers/auth/login.controller')
const refresh = require('../controllers/auth/refresh.controller')

router.post('/login',validate(schema.login), login)
router.post('/refresh', refresh)

module.exports = router