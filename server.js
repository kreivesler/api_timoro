const app = require('./app')
const db = require('./src/models')
const { connectRedis, closeRedis } = require('./src/config/redis.config')
const atualDb = db.sequelize.config.database

const PORT = process.env.PORT || 3000

async function startServer() {
    try{
        await connectRedis()
        await db.sequelize.authenticate()
        console.log(`✔ Connected successfully on: ${atualDb}.`)

        app.listen(PORT, ()=> {
        console.log(`✔ Server running on port ${PORT}`)
        })


        process.on('SIGINT', async () => {
            await closeRedis()
            process.exit(0)
        })
        process.on('SIGTERM', async () => {
            await closeRedis()
            process.exit(0)
        })

    } catch(err){
        console.error(`✖ Error in initial:`, err)
        process.exit(1)
    }
}

startServer()
