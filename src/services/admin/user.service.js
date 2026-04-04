const db = require('../../models')
const AppError = require('../../utils/error.utils')

exports.changeUserStatusService = async (id, status) => {
    const user = await db.User.findByPk(id)
    if (!user) throw new AppError('User not found', 404)
    
    await user.update({ status })
    return true
}

exports.listUsersService = async (query) => {
    const limit = parseInt(query.limit) || 20
    const offset = parseInt(query.offset) || 0
    
    const users = await db.User.findAndCountAll({
        attributes: ['id', 'name', 'email', 'status', 'user_type', 'cpf', 'created_at'],
        limit,
        offset,
        order: [['created_at', 'DESC']]
    })
    return users
}

exports.overrideCompanyPlanService = async (companyId, planId) => {
    const company = await db.Company.findByPk(companyId)
    if (!company) throw new AppError('Company not found', 404)
    
    await company.update({ plan_id: planId })
    return true
}
