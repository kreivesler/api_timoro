const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth.middleware')
const role = require('../middlewares/role.middleware')

const create = require('../controllers/application/create.controller')
const count = require('../controllers/application/count.controller')
const listCandidate = require('../controllers/application/listCandidate.controller')
const listJobs = require('../controllers/application/listJobs.controller')

//after /route, auth, role('candidate'), controller
router.post('/',  create)
router.get('/j/:jobId', count)
router.get('/j/:jobId/:page', listCandidate)
router.get('/u/:userId/:page', listJobs)

module.exports = router