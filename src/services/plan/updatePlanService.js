const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function updatePlanService(data) {
    const plan = await db.Plan.update(data)

    if(!plan){
        throw new AppError('Update plan failed', 400)
    }

    return true
}