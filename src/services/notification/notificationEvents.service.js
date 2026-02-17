const Notification = require('../notification/notification.service')


async function notifyNewApplication(companyUserId, jobTitle, jobId) {
    return Notification.create({
        user_id: companyUserId,
        type: 'application',
        title: 'New application',
        message: `New candidate on ${jobTitle}`,
        entity_id: jobId
    })
}

async function notifyStatusChange(candidateId, status, jobId) {
    return Notification.create({
        user_id: candidateId,
        type: 'status',
        title: 'Application update',
        message: `Status ${status}`,
        entity_id: jobId
    })
}

async function notifyCvView(candidateId, jobId, companyName) {
    return Notification.create({
        user_id: candidateId,
        type: 'cv_view',
        title: 'Viewed your cv',
        message: `The ${companyName} open your cv`,
        entity_id: jobId
    })
}

module.exports = {
    newApplication: notifyNewApplication,
    statusChange: notifyStatusChange,
    cvView: notifyCvView
}