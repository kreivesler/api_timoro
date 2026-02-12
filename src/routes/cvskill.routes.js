const express = require('express')
const router = express.Router()

const create = require('../controllers/cvskill/create.controller')
const getById = require('../controllers/cvskill/getById.controller')
const update = require('../controllers/cvskill/update.controller')
const remove = require('../controllers/cvskill/delete.controller')
const list = require('../controllers/cvskill/list.controller')

router.post('/', create)
router.get('/:cvId/:page', list)
router.get('/:id', getById)
router.put('/:id', update)
router.delete('/:id', remove)

module.exports = router