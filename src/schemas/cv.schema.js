const { z } = require('zod')

module.exports = cvSchema = {
    create: z.object({
        body: z.object({
            user_id: z.uuidv4(),
            city: z.string().min(5).trim(),
            state: z.string().min(2).trim(),
            district: z.string().min(5).trim(),
            summary: z.string().min(100).max(300).trim(),
            education_level: z.enum([
                'fundamental',
                'medio',
                'tecnico',
                'superior_cursando',
                'superior',
                'pos',
                'mestrado',
                'doutorado'
            ]),
            work_mode: z.enum(['remote', 'hybrid', 'onsite']).default('onsite'),
            available_for_hire: z.coerce.boolean()
        })
    }),
    update: z.object({
        params: z.object({
            id: z.uuidv4()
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
            available_for_hire: z.coerce.boolean().optional()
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