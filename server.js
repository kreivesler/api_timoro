const app = require('./app')
const db = require('./src/models')
const { connectRedis, redisClient } = require('./src/config/redis.config')
const atualDb = db.sequelize.config.database

const PORT = process.env.PORT || 3000

async function startServer() {
    try{
        await connectRedis()
        await db.sequelize.authenticate()
        console.log(`✔ Connected successfully on: ${atualDb}.`)

        const server = app.listen(PORT, ()=> {
        console.log(`✔ Server running on port ${PORT}`)
        })

        async function shutdown() {
            console.log('✖ Closing server...')

            await redisClient.quit()

            server.close(()=>{ process.exit(0)})
        }

        process.on('SIGINT', shutdown)
        process.on('SIGTERM', shutdown)

    } catch(err){
        console.error(`✖ Error in initial:`, err)
        process.exit(1)
    }
}

startServer()
