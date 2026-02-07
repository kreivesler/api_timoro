require('dotenv').config()
const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const authRoutes = require('./src/routes/authRoutes')

const corsConfig = require('./src/config/cors')


const app = express()

//parse JSON
app.use(express.json())

//parse form-data
app.use(express.urlencoded({ extended: true }))

//cookies
app.use(cookieParser())

//cors
app.use(cors(corsConfig))

//routes
app.use('/auth', authRoutes)

//router test
app.get('/api', (req, res)=>{
    res.send('Hello World!')
})

module.exports = app