const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function deletePlanService(planId) {
    const plan = await db.Plan.findByPk(planId)

    if(!plan){
        throw new AppError('Plan not exist', 404)
    }

    await plan.destroy()

    return true
}