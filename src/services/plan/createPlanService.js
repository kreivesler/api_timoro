const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function createPlanService(data) {
    const plan = await db.Plan.create(data)

    if(!plan){
        throw new AppError('Plan not created', 400)
    }

    return plan
}