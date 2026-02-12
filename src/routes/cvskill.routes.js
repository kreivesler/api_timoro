const express = require('express')
const router = express.Router()

const create = require('../controllers/cvskill/create.controller')
const getById = require('../controllers/cvskill/getById.controller')
const update = require('../controllers/cvskill/update.controller')
const remove = require('../controllers/cvskill/delete.controller')

router.post('/cvskills', create)
router.get('/cvskills/:id', getById)
router.put('/cvskills/:id', update)
router.delete('/cvskills/:id', remove)

module.exports = router