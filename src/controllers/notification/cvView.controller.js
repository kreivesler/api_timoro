const Notification = require('../../services/notification/notificationEvents.service')

module.exports = async (req, res, next) => {
    try{
        const{ candidate_id, job_id, company_name } = req.body
        await Notification.cvView(candidate_id, job_id, company_name)

        return res.status(201).send()
    }catch(err){
        next(err)
    }
}