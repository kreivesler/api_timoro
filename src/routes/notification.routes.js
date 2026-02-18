const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth.middleware')

const cvView = require('../controllers/notification/cvView.controller')
const read = require('../controllers/notification/read.controller')
const getAll = require('../controllers/notification/getAll.controller')
const remove = require('../controllers/notification/delete.controller')

router.post('/', auth, cvView)
router.patch('/:id', auth, read)
router.get('/a/', auth, getAll)
router.delete('/d/', auth, remove)

module.exports = router