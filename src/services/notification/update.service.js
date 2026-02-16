const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function updateNotification(id, data) {
    const notification = await db.Notification.findByPk(id)

    if(!notification) throw new AppError('Notification not found', 404)

    await notification.update(data)

    return notification
}