const AppError = require('../utils/error.utils')

module.exports = function role({ userTypes = [], companyRoles = []}){
    return (req, res, next)=>{
        if(!req.user) throw new AppError('User not authenticated', 401)
        
        const { user_type, company_role } = req.user

        if(userTypes.length && !userTypes.includes(user_type)){
            throw new AppError('Forbidden', 403)
        }

        if(companyRoles.length && !companyRoles.includes(company_role)){
            throw new AppError('Forbidden', 403)
        }

        next()
    }
}