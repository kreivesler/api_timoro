const express = require('express')
const router = express.Router()

const cvView = require('../controllers/notification/cvView.controller')
const read = require('../controllers/notification/read.controller')
const getAll = require('../controllers/notification/getAll.controller')
const remove = require('../controllers/notification/delete.controller')

router.post('/', cvView)
router.patch('/:id', read)
router.get('/a/', getAll)
router.delete('/d/', remove)

module.exports = router