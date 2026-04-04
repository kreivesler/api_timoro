const count = require('./count.controller')
const create = require('./create.controller')
const destroy = require('./delete.controller')
const getById = require('./getById.controller')
const search = require('./search.controller')
const update = require('./update.controller')

module.exports = {
  count,
  create,
  destroy,
  getById,
  search,
  update
}
