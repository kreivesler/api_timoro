const db = require('../../models')
const AppError = require('../../utils/appError')

module.exports = async function updatePlanService(id, data) {
    const plan = await db.Plan.findByPk(id)

    if(!plan){
        throw new AppError('Update plan found', 404)
    }

    await plan.update(data)
    
    return plan
}