const db = require('../../models')
const AppError = require('../../utils/error.utils')
const jobCache = require('../../utils/cache/job.cache')

module.exports = async function createJob(data) {
    // 1. Validar a Regra de Negócios / Limite do Plano Associado à Empresa
    const company = await db.Company.findByPk(data.company_id, {
        include: [{ model: db.Plan }]
    });

    if (!company) throw new AppError('Empresa não encontrada', 404);
    if (!company.Plan) throw new AppError('A empresa não possui um plano de assinatura vinculado.', 403);

    const activeJobsCount = await db.Job.count({
        where: { 
            company_id: company.id,
            status: 'open'
        }
    });

    if (activeJobsCount >= company.Plan.max_jobs) {
        throw new AppError(`O limite do seu Plano atual é de ${company.Plan.max_jobs} vagas abertas simultaneamente. Faça upgrade para publicar mais vagas.`, 403);
    }

    // 2. Prosseguir com a criação da vaga
    const job = await db.Job.create(data)

    if(!job){
        throw new AppError('Job not created', 400)
    }

    await jobCache.create()

    return job
}