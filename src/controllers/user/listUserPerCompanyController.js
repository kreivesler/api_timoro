const listUserPerCompanyService = require('../../services/user/listUserPerCompanyService')

module.exports = async function listUserPerCompanyController(req, res, next) {
    try{
        const page = req.params
        const users = await listUserPerCompanyService(page)

        return res.status(200).json(users)
    }catch(err){
        next(err)
    }
}