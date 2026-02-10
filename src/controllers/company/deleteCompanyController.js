const deleteCompanyService = require('../../services/company/deleteCompanyService')

module.exports = async function deleteCompanyController(req, res, next) {
    try{
        const id = req.params
        await deleteCompanyService(id)

        return res.status(204).send()
    }catch(err){
        next(err)
    }
}