require('dotenv').config()
const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const rateLimit = require('express-rate-limit')
const helmet = require('helmet')

const asaasWebhook = require('./src/routes/webhook.routes')

const authRoutes = require('./src/routes/auth.routes')
const userRoutes = require('./src/routes/user.routes')
const planRoutes = require('./src/routes/plan.routes')
const companyRoutes = require('./src/routes/company.routes')
const jobRoutes = require('./src/routes/job.routes')
const skillRoutes = require('./src/routes/skill.routes')
const cvRoutes = require('./src/routes/cv.routes')
const cvSkillRoutes = require('./src/routes/cvskill.routes')
const experienceRoutes = require('./src/routes/experience.routes')
const applicationRoutes = require('./src/routes/application.routes')
const notificationRoutes = require('./src/routes/notification.routes')
const adminRoutes = require('./src/routes/admin.routes')

const corsConfig = require('./src/config/cors.config')

const globalLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 300
})

const app = express()

app.set('trust proxy', 1)

//helmet
app.use(helmet({ crossOriginResourcePolicy: false }))

//parse JSON
app.use(express.json({ limit: '10kb'}))

//parse form-data
app.use(express.urlencoded({ extended: true }))

//cookies
app.use(cookieParser())

//cors
app.use(cors(corsConfig))

//limiter
app.use(globalLimiter)

//webhooks
app.use('/webhooks', asaasWebhook)

//routes
app.use('/admin', adminRoutes)
app.use('/auth', authRoutes)
app.use('/plans', planRoutes)
app.use('/users', userRoutes)
app.use('/companies', companyRoutes)
app.use('/jobs', jobRoutes)
app.use('/skills', skillRoutes)
app.use('/cvs', cvRoutes)
app.use('/cvskills', cvSkillRoutes)
app.use('/experiences', experienceRoutes)
app.use('/applications', applicationRoutes)
app.use('/notifications', notificationRoutes)

//router test
app.get('/api', (req, res)=>{
    res.send('Hello World!')
})
//Error middleware
app.use((err, req, res, next)=>{
    console.error(err)

    return res.status(err.statusCode || 500).json({ message: err.message || 'Internal server error'})
})

module.exports = app