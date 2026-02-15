const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function deleteNotification(notifId) {
    const notification = await db.Notification.findByPk(notifId)

    if(!notification) throw new AppError('Notification not found', 404)

    await notification.destroy()

    return true
}