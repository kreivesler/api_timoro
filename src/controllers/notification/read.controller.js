const Notification = require('../../services/notification/notification.service')

module.exports = async (req, res, next) => {
    try{
        await Notification.isRead(req.params.id, req.user.id)

        return res.status(201).send()
    }catch(err){
        next(err)
    }
}