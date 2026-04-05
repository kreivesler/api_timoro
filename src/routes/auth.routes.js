const express = require('express')
const router = express.Router()

const validate = require('../middlewares/validate.middleware')
const schema = require('../schemas/auth.schema')

const login = require('../controllers/auth/login.controller')
const refresh = require('../controllers/auth/refresh.controller')
const register = require('../controllers/auth/register.controller')
const forgotPassword = require('../controllers/auth/forgotPassword.controller')
const resetPassword = require('../controllers/auth/resetPassword.controller')

router.post('/register', validate(schema.register), register)
router.post('/login',validate(schema.login), login)
router.post('/refresh', refresh)
router.post('/forgot-password', validate(schema.forgotPassword), forgotPassword)
router.post('/reset-password', validate(schema.resetPassword), resetPassword)

module.exports = router