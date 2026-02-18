const dropCache = require('../cache.util')

async function onCreateCv() {
    await dropCache("cvs:search:*")
}

async function onUpdateCv(userId) {
    await dropCache(`cvs:${userId}:*`)
    await dropCache("cvs:search:*")
}

async function onDeleteCv(userId) {
    await dropCache(`cvs:${userId}:*`)
    await dropCache("cvs:search:*")
}

module.exports = {
    create: onCreateCv,
    update: onUpdateCv,
    delete: onDeleteCv
}