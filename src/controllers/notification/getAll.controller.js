const Notification = require('../../services/notification/notification.service')

module.exports = async (req, res, next) => {
    try{
        const list = await Notification.get(req.user.id)

        return res.status(200).json(list)
    }catch(err){
        next(err)
    }
}