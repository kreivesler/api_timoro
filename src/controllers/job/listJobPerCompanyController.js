const listJobPerCompanyService = require('../../services/job/listJobPerCompanyService')

module.exports = async function listJobPerCompanyController(req, res, next) {
    try{
        const id = req.query.company_id
        const page = req.query.page
        const list = await listJobPerCompanyService(id, page)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}