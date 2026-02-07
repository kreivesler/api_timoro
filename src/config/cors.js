require('dotenv').config()
const isProd = process.env.NODE_ENV === 'production'
const allowedOrigins = isProd ? ['https://timoro.com.br'] : ['http://localhost:5173']

module.exports = corsConfig = {
    origin: allowedOrigins,
    credentials: true,
}