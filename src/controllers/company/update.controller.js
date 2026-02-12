const updateCompany = require('../../services/company/update.service')

module.exports = async (req, res, next) => {
    try{
        const id = req.params.id
        const data = req.body

        const company = await updateCompany(id, data)

        return res.status(201).json(company)
    }catch(err){
        next(err)
    }
}