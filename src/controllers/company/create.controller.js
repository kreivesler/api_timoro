const createCompany = require('../../services/company/create.service')

module.exports = async (req, res, next) => {
    try{
        const company = await createCompany(req.body)

        return res.status(201).json(company)
    }catch(err){
        next(err)
    }
}