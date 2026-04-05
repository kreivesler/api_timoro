const db = require('../../models')
const AppError = require('../../utils/error.utils')
const Notification = require('../../services/notification/notificationEvents.service')

module.exports = async function createApplication(data) {
    const job = await db.Job.findByPk(data.job_id,{ attributes: ['company_id','title', 'id']})
    if(!job) throw new AppError('Job not found', 404)

    const company = await db.Company.findByPk(job.company_id, { 
        attributes: ['user_id', 'plan_id'],
        include: [{ model: db.Plan, attributes: ['has_ai_screening', 'max_candidates_per_jobs'] }]
    })

    if (!company || !company.Plan) throw new AppError('A empresa desta vaga está inativa ou sem plano.', 403)

    // 1. Validando o limite da Empresa (Plan.max_candidates_per_jobs)
    const currentApplications = await db.Application.count({ where: { job_id: job.id } })
    if (currentApplications >= company.Plan.max_candidates_per_jobs) {
        // Pausar a vaga automaticamente no DB é uma boa prática
        await db.Job.update({ status: 'paused' }, { where: { id: job.id } })
        throw new AppError('Esta vaga chegou ao limite máximo de inscrições e não aceita mais novos candidatos.', 403)
    }

    // 2. Validando o limite do Candidato (Plano Free vs Premium)
    const user = await db.User.findByPk(data.user_id, { attributes: ['id', 'is_premium'] })
    if (!user) throw new AppError('Candidato não encontrado', 404)

    if (!user.is_premium) {
        // Limite padrão diário para plano Free (ex: 5 candidaturas/dia)
        const startOfDay = new Date()
        startOfDay.setHours(0, 0, 0, 0)
        
        const endOfDay = new Date()
        endOfDay.setHours(23, 59, 59, 999)

        const [results] = await db.sequelize.query(`
            SELECT COUNT(*) AS total_today 
            FROM applications 
            WHERE user_id = :userId AND created_at BETWEEN :start AND :end
        `, {
            replacements: { userId: user.id, start: startOfDay, end: endOfDay },
            type: db.sequelize.QueryTypes.SELECT
        })

        if (results.total_today >= 5) {
            throw new AppError('Você atingiu o limite de candidaturas diárias do plano gratuito. Mude para o Premium para enviar ilimitados!', 429)
        }
    }

    // 3. Tudo Certo! Prossiga com a candidatura.
    const application = await db.Application.create(data)

    if(!application) throw new AppError('Application not created', 400)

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