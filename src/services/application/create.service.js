const db = require('../../models')
const AppError = require('../../utils/error.utils')
const Notification = require('../../services/notification/notificationEvents.service')

module.exports = async function createApplication(data) {
    const application = await db.Application.create(data)

    if(!application) throw new AppError('Application not created', 400)

    const job = await db.Job.findByPk(data.job_id,{ attributes: ['company_id','title']})

    if(!job) throw new AppError('Job not found', 404)

    const companyUserId = await db.Company.findByPk(job.company_id, { attributes: ['user_id']})

    await Notification.newApplication(companyUserId, job.title, job.id)

    // Fire AI Screening in background
    const geminiService = require('../../services/ai/gemini.service')
    geminiService.analyzeApplication(application.id).catch(err => {
        console.error("Unhandeled outer error on AI screening:", err)
    })

    return application
}