const db = require('../../models')
const AppError = require('../../utils/appError')
module.exports = async function createApplicationService(data) {
    const application = await db.Application.create(data)

    if(!application) throw new AppError('Application not created', 400)

    return application
}