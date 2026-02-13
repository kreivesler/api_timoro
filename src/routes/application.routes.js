const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth.middleware')
const role = require('../middlewares/role.middleware')

const create = require('../controllers/application/create.controller')
const count = require('../controllers/application/count.controller')
const listCandidate = require('../controllers/application/listCandidate.controller')
const listJobs = require('../controllers/application/listJobs.controller')

router.post('/', auth, role('candidate'), create)
router.get('/:jobId',auth, role('company'), count)
router.get('/:jobId/:page', listCandidate)
router.get('/:userId/:page', listJobs)

module.exports = router