const db = require('../../models')

module.exports = async function getAllNotification(userId, page) {
    const limit = 10
    const { count, rows } = await db.Notification.findAndCountAll({
        where: { user_id: userId },
        limit: limit,
        offset: (page -1) * limit,
        attributes: ['id','message', 'createdAt', 'read', 'title', 'type']
    })

    if(count === 0) return { count: 0, amountPages: 0, page: page, rows: []}

    return { count: count, amountPages: Math.ceil(count / limit), page: page, rows: rows }
}