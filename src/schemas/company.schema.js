const { z } = require('zod')
const { name, cpf, phone } = require('../utils/regex.utils')

module.exports = companySchema = {
    create: z.object({
        body: z.object({
            user_id: z.uuidv4().trim().require(),
            plan_id: z.uuidv4().trim().require(),
            name: z.string().min(10).max(100).trim().regex(name),
            description: z.string().min(2).trim().optional(),
            cnpj: z.string().min(11).max(14).trim().regex(cpf),
            phone_number: z.string().min(9).trim().regex(phone).optional(),
            website: z.string().min(10).trim().optional(),
            email: z.email().min(10).trim().optional()
        })
    }),
    update: z.object({
        params: z.object({
            id: z.uuidv4().trim().require()
        }),
        body: z.object({
            name: z.string().min(10).max(100).trim().regex(name).optional(),
            description: z.string().min(2).trim().optional(),
            phone_number: z.string().min(9).trim().regex(phone).optional(),
            website: z.string().min(10).trim().optional(),
            email: z.email().min(10).trim().optional()
        })
    }),
    getById: z.object({
        params: z.object({
            id: z.uuidv4().trim().require()
        })
    }),
    remove: z.object({
        params: z.object({
            id: z.uuidv4().trim().require()
        })
    }),
    search: z.object({
        query: z.object({
            name: z.string().min(10).max(100).trim().regex(name).optional(),
            cnpj: z.string().min(11).max(14).trim().regex(cpf).optional(),
        })
    })

}