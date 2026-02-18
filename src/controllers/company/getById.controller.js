const getCompanyById = require('../../services/company/getById.service')

module.exports = async (req, res, next) => {
    try{
        const id = req.validated.params.id
        const company = await getCompanyById(id)

        return res.status(200).json(company)
    }catch(err){
        next(err)
    }
}