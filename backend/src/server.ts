import express, { Express } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import connectDB from './config/database.ts'
import { errorHandler } from './middleware/errorHandler.ts'

dotenv.config()

const app: Express = express()

// Middleware
app.use(helmet())
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ limit: '50mb', extended: true }))

// Connect Database
connectDB()

// Routes (will be added)
app.get('/api/health', (req, res) => {
  res.json({ status: 'API is running', timestamp: new Date() })
})

// Mount API routes
import authRoutes from './routes/auth.ts'
import uploadRoutes from './routes/uploads.ts'
app.use('/api/auth', authRoutes)
app.use('/api/uploads', uploadRoutes)

// Error Handler
app.use(errorHandler)

// Server
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`📚 RwandaLearn Hub Backend Started`)
})

export default app
