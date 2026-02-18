const { z } = require('zod')
const regexValidate = require('../utils/regex.utils')

const userSchema = {
    create: z.object({
        body: z.object({
            name: z.string().min(10).max(150).regex(regexValidate.name).trim(),
            email: z.email().min(10).max(100).trim(),
            cpf: z.string().min(11).max(14).regex(regexValidate.cpf).trim(),
            password: z.string().min(5).max(8).regex(regexValidate.password).trim(),
            phone_number: z.string().min(9).max(11).regex(regexValidate.phone).trim(),
            role: z.enum(['candidate','company','admin']).default('candidate'),
            country: z.string().min(3).optional(),
            state: z.string().min(2).optional(),
            city: z.string().min(5).optional(),
            district: z.string().min(5).optional(),
            address: z.json().optional()
        })

    }),
    update: z.object({
        params: z.object({
            id: z.uuidv4().require()
        }),
        body: z.object({
            email: z.email().min(10).max(100).trim().optional(),
            password: z.string().min(5).max(8).regex(regexValidate.password).trim().optional(),
            phone_number: z.string().min(9).max(11).regex(regexValidate.phone).trim().optional(),
            country: z.string().min(3).optional(),
            state: z.string().min(2).optional(),
            city: z.string().min(5).optional(),
            district: z.string().min(5).optional(),
            address: z.json().optional()
        })
    }),
    getById: z.object({
        params: z.object({ id: z.uuidv4.require() })
    }),
    remove: z.object({
        params: z.object({ id: z.uuidv4.require() })
    })
}

module.exports = userSchema