const { z } = require('zod')

module.exports = cvSchema = {
    create: z.object({
        body: z.object({
            user_id: z.uuidv4().require(),
            city: z.string().min(5).trim().require(),
            state: z.string().min(2).trim().require(),
            district: z.string().min(5).trim().require(),
            summary: z.string().min(100).max(300).trim().require(),
            education_level: z.enum([
                'fundamental',
                'medio',
                'tecnico',
                'superior_cursando',
                'superior',
                'pos',
                'mestrado',
                'doutorado'
            ]).require(),
            work_mode: z.enum(['remote', 'hybrid', 'onsite']).default('onsite'),
            available_for_hire: z.boolean().require()
        })
    }),
    update: z.object({
        params: z.object({
            id: z.uuidv4().require()
        }),
        body: z.object({
            city: z.string().min(5).trim().optional(),
            state: z.string().min(2).trim().optional(),
            district: z.string().min(5).trim().optional(),
            summary: z.string().min(100).max(300).trim().optional(),
            education_level: z.enum([
                'fundamental',
                'medio',
                'tecnico',
                'superior_cursando',
                'superior',
                'pos',
                'mestrado',
                'doutorado'
            ]).optional(),
            work_mode: z.enum(['remote', 'hybrid', 'onsite']).default('onsite').optional(),
            available_for_hire: z.boolean().optional()
        })
    }),
    getById: z.object({
        params: z.object({
            id: z.uuidv4().require()
        })
    }),
    remove: z.object({
        params: z.object({
            id: z.uuidv4().require()
        })
    }),
    search: z.object({
        query: z.object({
            city: z.string().min(5).trim().optional(),
            state: z.string().min(2).trim().optional(),
            district: z.string().min(5).trim().optional(),
            summary: z.string().min(100).max(300).trim().optional(),
            educationLevel: z.enum([
                'fundamental',
                'medio',
                'tecnico',
                'superior_cursando',
                'superior',
                'pos',
                'mestrado',
                'doutorado'
            ]).optional(),
            workMode: z.enum(['remote', 'hybrid', 'onsite']).default('onsite').optional(),
            availableForHire: z.boolean().optional(),
            country: z.string().min(5).optional(),
            skill: z.string().min(2).optional()
        })
    })
}