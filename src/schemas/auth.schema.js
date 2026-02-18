const { z } = require('zod')
const { password } = require('../utils/regex.utils')

const authSchema = {
    login: z.object({
        body: z.object({
            email: z.email().min(10).max(100).trim(),
            password: z.string().min(5).max(8).regex(password).trim()
        })
    })
}

module.exports = authSchema