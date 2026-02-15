const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function deleteAllByComapany(companyId) {
    const deletedRows = await db.Notification.destroy({ 
        where: { company_id: companyId }
    })

    if(deletedRows === 0) throw new AppError('Notifications not found', 404)

    return true
}