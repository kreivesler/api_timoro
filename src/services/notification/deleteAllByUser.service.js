const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function deleteAllByUser(userId) {
    const deletedRows = await db.Notification.destroy({ where: { user_id: userId}})

    if(deletedRows === 0) throw new AppError('Notifications not found', 404)


    return true
}