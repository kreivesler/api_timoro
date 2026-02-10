const listCompanyWithPlanService = require('../../services/company/listCompanyWithPlanService')

module.exports = async function listCompanyWithPlanController(req, res, next) {
    try{
        const page = req.params
        const list = await listCompanyWithPlanService(page)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}