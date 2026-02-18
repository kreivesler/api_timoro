const { ZodError } = require('zod')

module.exports = function validate(schema){
    return (req, res, next) => {
        try{
            const data = schema.parse({
                body: req.body,
                query: req.query,
                params: req.params
            })

            req.validated = data
            next()
        }catch(err){
            if( err instanceof ZodError ){
                return res.status(400).json({
                    error: 'Validation error',
                    fields: err.errors.map(e => ({
                        path: e.path.join('.'),
                        message: e.message
                    }))
                })
            }
            return res.status(500).json({ error: 'Internal server error'})
        }
        
    }
}