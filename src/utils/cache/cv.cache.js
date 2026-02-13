const dropCache = require('../cache.util')

async function onCreateCv() {
    await dropCache("cvs:search:*")
}

async function onUpdateCv(cvId) {
    await dropCache(`cvs:id:${cvId}`)
    await dropCache(`cvs:skills:${cvId}`)
    await dropCache("cvs:search:*")
}

async function onDeleteCv(cvId) {
    await dropCache(`cvs:id:${cvId}`)
    await dropCache(`cvs:skills:${cvId}`)
    await dropCache("cvs:search:*")
}

module.exports = {
    create: onCreateCv,
    update: onUpdateCv,
    delete: onDeleteCv
}