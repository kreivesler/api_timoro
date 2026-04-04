const express = require('express')
const router = express.Router()

const role = require('../middlewares/role.middleware')
const auth = require('../middlewares/auth.middleware')
const adminController = require('../controllers/admin/user.controller')

router.use(auth)
router.use(role({ userTypes: ['admin', 'SUPER_ADMIN', 'TIMORO_ADMIN'] }))

router.get('/users', adminController.listUsers)
router.patch('/users/:id/status', adminController.changeStatus)
router.patch('/companies/:companyId/override-plan', adminController.overridePlan)

module.exports = router
