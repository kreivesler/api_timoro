const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth.middleware')
const role = require('../middlewares/role.middleware')

const create = require('../controllers/application/create.controller')
const count = require('../controllers/application/count.controller')
const listCandidate = require('../controllers/application/listCandidate.controller')
const listJobs = require('../controllers/application/listJobs.controller')

//after /route, auth, role('candidate'), controller
router.post('/', auth, role('candidate'),  create)
router.get('/j/:jobId', auth, role('company'), count)
router.get('/j/:jobId/:page', auth, role('company'), listCandidate)
router.get('/u/:userId/:page', auth, role('candidate'), listJobs)

module.exports = router