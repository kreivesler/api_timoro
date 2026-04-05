const express = require('express')
const router = express.Router()

const validate = require('../middlewares/validate.middleware')
const schema = require('../schemas/auth.schema')

const login = require('../controllers/auth/login.controller')
const refresh = require('../controllers/auth/refresh.controller')
const register = require('../controllers/auth/register.controller')
const forgotPassword = require('../controllers/auth/forgotPassword.controller')
const resetPassword = require('../controllers/auth/resetPassword.controller')
const me = require('../controllers/auth/me.controller')
const logout = require('../controllers/auth/logout.controller')

const authMiddleware = require('../middlewares/auth.middleware')

router.post('/register', validate(schema.register), register)
router.post('/login',validate(schema.login), login)
router.post('/refresh', refresh)
router.post('/forgot-password', validate(schema.forgotPassword), forgotPassword)
router.post('/reset-password', validate(schema.resetPassword), resetPassword)

router.get('/me', authMiddleware, me)
router.post('/logout', authMiddleware, logout)

module.exports = router