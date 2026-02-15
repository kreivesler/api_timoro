const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function createNotification(data) {
    const result = await db.Notification.create(data)

    if(!result) throw new AppError('Notification not created', 400)

    return result
}