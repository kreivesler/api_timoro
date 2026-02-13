const dropCache = require('../cache.util')

async function onCreateUser() {
    await dropCache("users:search:*")
}

async function onUpdateUser(userId) {
    await dropCache(`users:id:${userId}`)
    await dropCache("users:search:*")
}

async function onDeleteUser(userId) {
    await dropCache(`users:id:${userId}`)
    await dropCache("users:search:*")
}

module.exports = {
    create: onCreateUser,
    update: onUpdateUser,
    delete: onDeleteUser
}