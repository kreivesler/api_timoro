const deleteCompany = require('../../services/company/delete.service')

module.exports = async (req, res, next) => {
    try{
        const id = req.validated.params.id
        await deleteCompany(id)

        return res.status(204).send()
    }catch(err){
        next(err)
    }
}