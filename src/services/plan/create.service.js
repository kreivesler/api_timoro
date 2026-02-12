const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function createPlan(data) {
    const plan = await db.Plan.create(data)

    if(!plan){
        throw new AppError('Plan not created', 400)
    }

    return plan
}