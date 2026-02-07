const app = require('./app')
const db = require('./src/models')
const atualDb = db.sequelize.config.database

const PORT = process.env.PORT || 3000

async function startServer() {
    try{
        await db.sequelize.authenticate()
        console.log(`✔ Connected successfully on: ${atualDb}.`)

        app.listen(PORT, ()=> {
        console.log(`✔ Server running on port ${PORT}`)
        })

    } catch(err){
        console.error(`✖ Error in connect on DB:`, err)
    }
}

startServer()
