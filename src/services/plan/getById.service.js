const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async function getPlanById(planId) {
    const plan = await db.Plan.findByPk(planId)

    if(!plan){
        throw new AppError('Plan not exist', 404)
    }

    return plan
}