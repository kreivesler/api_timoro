const createCompany = require('../../services/company/create.service')

module.exports = async (req, res, next) => {
    try{
        const data = req.validated.body
        const company = await createCompany(data)

        return res.status(201).json(company)
    }catch(err){
        next(err)
    }
}