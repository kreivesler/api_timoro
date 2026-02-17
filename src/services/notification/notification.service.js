const db = require('../../models')

async function createNotification(data) {
    return await db.Notification.create(data)
}

async function getAll(userId) {
    return await db.Notification.findAll({ where: { user_id: userId }, order: [ ['created_at', 'DESC']]})
}

async function markAsRead(id, userId) {
    return db.Notification.update(
        { read: true},
        { where: { id: id, user_id: userId }}
    )
}

async function deleteAll(userId) {
    await db.Notification.destroy({ where: { user_id: userId}})
    return true
}

module.exports = { create: createNotification, get: getAll, isRead: markAsRead, delete: deleteAll }