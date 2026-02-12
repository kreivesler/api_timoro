const db = require('../../models')
const AppError = require('../../utils/error.utils')
module.exports = async function createApplication(data) {
    const application = await db.Application.create(data)

    if(!application) throw new AppError('Application not created', 400)

    return application
}