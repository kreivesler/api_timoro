const express = require('express')
const router = express.Router()

const create = require('../controllers/cv/create.controller')
const getById = require('../controllers/cv/getById.controller')
const update = require('../controllers/cv/update.controller')
const remove = require('../controllers/cv/delete.controller')
const search = require('../controllers/cv/search.controller')

router.post('/', create)
router.get('/search', search)
router.get('/:id', getById)
router.put('/:id', update)
router.delete('/:id', remove)


module.exports = router