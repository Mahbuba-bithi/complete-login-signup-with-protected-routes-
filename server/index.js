import express from 'express'
import cors from 'cors'
import authRouter from './routes/authRoutes.js'
import { connectToDatabase } from './lib/db.js'

const app = express()
app.use(cors())
app.use(express.json())
app.use('/auth', authRouter)

// Initialize database connection
connectToDatabase().then(() => {
    console.log('Database connected')
}).catch(err => {
    console.log('Database connection failed:', err)
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})