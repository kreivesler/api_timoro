const { application } = require('express')
const { z } = require('zod')

module.exports = jobSchema = {
    create: z.object({
        body: z.object({
            company_id: z.uuidv4(),
            title: z.string().min(5).trim(),
            description: z.string().min(100).trim(),
            experience: z.enum(['sem-experiencia', 'junior', 'pleno', 'senior']),
            remote: z.coerce.boolean(),
            nivel: z.enum(['operational', 'assistant', 'strategic']),
            status: z.enum(['open', 'closed', 'paused']).default('open'),
            expires_at: z.coerce.date().optional(),
            country: z.string().min(5).trim(),
            state: z.string().min(2).trim(),
            city: z.string().min(5).trim()
        })
    }),
    update: z.object({
        params: z.object({
            id: z.uuidv4()
        }),
        body: z.object({
            status: z.enum(['open', 'closed', 'paused']).optional(),
            title: z.string().min(5).trim().optional(),
            description: z.string().min(100).trim().optional(),
            experience: z.enum(['sem-experiencia', 'junior', 'pleno', 'senior']).optional(),
            remote: z.coerce.boolean(),
            state: z.string().min(2).trim().optional(),
            city: z.string().min(5).trim().optional(),
            applications_count: z.coerce.number()
        })
    }),
    getById: z.object({
        params: z.object({
            id: z.uuidv4()
        })
    }),
    remove: z.object({
        params: z.object({
            id: z.uuidv4()
        })
    }),
    listJobsPerCompany: z.object({
        query: z.object({
            company_id: z.uuidv4().trim(),
            page: z.coerce.number()
        })
    }),
    search: z.object({
        query: z.object({
            status: z.enum(['open', 'closed', 'paused']).optional(),
            title: z.string().min(5).trim().optional(),
            experience: z.enum(['sem-experiencia', 'junior', 'pleno', 'senior']).optional(),
            remote: z.coerce.boolean().optional(),
            state: z.string().min(2).trim().optional(),
            city: z.string().min(5).trim().optional(),
            country: z.string().min(5).trim().optional(),
            nivel: z.enum(['operational', 'assistant', 'strategic']).optional(),
            companyId: z.uuidv4().trim().optional(),
            page: z.coerce.number()
        })
    })
}