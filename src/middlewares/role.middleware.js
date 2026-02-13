const AppError = require('../utils/error.utils')

module.exports = function role(requiredRole){
    return (req, res, next)=>{
        if(!req.user) throw new AppError('User not authenticated', 401)

        if(req.user.role !== requiredRole) throw new AppError('Forbidden', 403)

        next()
    }
}