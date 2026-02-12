const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function updatePlan(id, data) {
    const plan = await db.Plan.findByPk(id)

    if(!plan){
        throw new AppError('Update plan found', 404)
    }

    await plan.update(data)
    
    return plan
}