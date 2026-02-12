const express = require('express')
const router = express.Router()

const create = require('../controllers/cv/create.controller')
const getById = require('../controllers/cv/getById.controller')
const update = require('../controllers/cv/update.controller')
const remove = require('../controllers/cv/delete.controller')
const search = require('../controllers/cv/search.controller')

router.post('/cvs', create)
router.get('/cvs:id', getById)
router.put('/cvs/:id', update)
router.delete('/cvs/:id', remove)
router.get('/cvs', search)

module.exports = router