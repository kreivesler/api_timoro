const { z } = require('zod')
const regexValidate = require('../utils/regex.utils')
const userType = ['candidate','company','admin_global']
const companyRole = ['owner', 'admin', 'recruiter', 'viewer']

const userSchema = {
    create: z.object({
        body: z.object({
            name: z.string().min(10).max(150).regex(regexValidate.name).trim(),
            birth_date: z.string().min(10).trim(),
            email: z.email().min(10).max(100).trim(),
            cpf: z.string().min(11).max(14).regex(regexValidate.cpf).trim().optional(),
            password: z.string().min(5).max(8).regex(regexValidate.password).trim(),
            phone_number: z.string().min(9).max(11).regex(regexValidate.phone).trim().optional(),
            user_type: z.enum(userType),
            country: z.string().min(3).optional(),
            state: z.string().min(2).optional(),
            city: z.string().min(5).optional(),
            district: z.string().min(5).optional(),
            address: z.json().optional(),
            company_id: z.uuid().optional(),
            company_role: z.enum(companyRole).optional()
        })

    }),
    update: z.object({
        params: z.object({
            id: z.uuidv4()
        }),
        body: z.object({
            email: z.email().min(10).max(100).trim().optional(),
            password: z.string().min(5).max(8).regex(regexValidate.password).trim().optional(),
            phone_number: z.string().min(9).max(11).regex(regexValidate.phone).trim().optional(),
            country: z.string().min(3).optional(),
            state: z.string().min(2).optional(),
            city: z.string().min(5).optional(),
            district: z.string().min(5).optional(),
            address: z.json().optional(),
            company_role: z.enum(companyRole).optional()
        })
    }),
    getById: z.object({
        params: z.object({ id: z.uuidv4() })
    }),
    remove: z.object({
        params: z.object({ id: z.uuidv4() })
    })
}

module.exports = userSchema