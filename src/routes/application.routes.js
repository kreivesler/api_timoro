const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth.middleware')
const role = require('../middlewares/role.middleware')

const create = require('../controllers/application/create.controller')
const count = require('../controllers/application/count.controller')
const listCandidate = require('../controllers/application/listCandidate.controller')
const listJobs = require('../controllers/application/listJobs.controller')

//after /route, auth, role('candidate'), controller
router.post('/', auth, role({ userTypes: ['candidate']}),  create)
router.get('/j/:jobId', auth, role({ userTypes: ['company'], companyRoles: ['admin','owner', 'recruiter']}), count)
router.get('/j/:jobId/:page', auth, role({ userTypes: ['company'], companyRoles: ['recruiter','admin']}), listCandidate)
router.get('/u/:userId/:page', auth, role({ userTypes: ['candidate']}), listJobs)

module.exports = router