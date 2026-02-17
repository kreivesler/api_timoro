const Notification = require('../../services/notification/notification.service')

module.exports = async (req, res, next) => {
    try{
        await Notification.delete(req.user.id)

        return res.status(204).send()
    }catch(err){
        next(err)
    }
}