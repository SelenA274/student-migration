import 'dotenv/config'
import express from 'express'
import connectDB from './src/config/db.js'
import migrationRoutes from './src/routes/migration.routes.js'
const app = express()


app.use(express.json()) 
app.use(express.urlencoded({ extended: true }))



app.use('/api/migrations', migrationRoutes)

app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString()
    })
})

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    })
})


app.use((err, req, res, next) => {
    console.error(' Server Error:', err.message)
    res.status(500).json({
        success: false,
        error: err.message
    })
})


connectDB()
export default app