const { changeUserStatusService, listUsersService } = require('../../services/admin/user.service')

exports.changeStatus = async (req, res, next) => {
    try {
        const { id } = req.params
        const { status } = req.body
        await changeUserStatusService(id, status)
        res.status(200).json({ message: 'Status updated successfully' })
    } catch(err) { 
        next(err) 
    }
}

exports.listUsers = async (req, res, next) => {
    try {
        const users = await listUsersService(req.query)
        res.status(200).json(users)
    } catch(err) { 
        next(err) 
    }
}

exports.overridePlan = async (req, res, next) => {
    try {
        const { companyId } = req.params;
        const { planId } = req.body;
        const { overrideCompanyPlanService } = require('../../services/admin/user.service')
        await overrideCompanyPlanService(companyId, planId);
        res.status(200).json({ message: 'Plan overriden successfully' });
    } catch(err) { 
        next(err) 
    }
}
