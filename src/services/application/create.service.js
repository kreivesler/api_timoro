const db = require('../../models')
const AppError = require('../../utils/error.utils')
const Notification = require('../../services/notification/notificationEvents.service')

module.exports = async function createApplication(data) {
    const application = await db.Application.create(data)

    if(!application) throw new AppError('Application not created', 400)

    const job = await db.Job.findByPk(data.job_id,{ attributes: ['company_id','title']})

    if(!job) throw new AppError('Job not found', 404)

    const company = await db.Company.findByPk(job.company_id, { 
        attributes: ['user_id', 'plan_id'],
        include: [{ model: db.Plan, attributes: ['has_ai_screening'] }]
    })

    await Notification.newApplication(company.user_id, job.title, job.id)

    // Check if company plan has AI screening
    if (company.Plan && company.Plan.has_ai_screening) {
        // Fire AI Screening in background
        const geminiService = require('../../services/ai/gemini.service')
        geminiService.analyzeApplication(application.id).catch(err => {
            console.error("Unhandled outer error on AI screening:", err)
        })
    } else {
        application.update({ ai_score: null, ai_reason: "Funcionalidade de Triagem por I.A indisponível neste Plano." }).catch(()=>{})
    }

    return application
}