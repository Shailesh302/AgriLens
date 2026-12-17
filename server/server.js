import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import { connectDatabase } from './config/db.js'
import { errorHandler, notFound } from './middleware/errors.js'
import api from './routes/api.js'

dotenv.config()

const app = express()
const port = Number(process.env.PORT) || 5000

app.use(cors({ origin: process.env.CLIENT_ORIGIN || true }))
app.use(express.json({ limit: '1mb' }))
app.get('/', (_req, res) => {
  res.json({ name: 'AgriLens API', health: '/api/health' })
})
app.use('/api', api)
app.use(notFound)
app.use(errorHandler)

await connectDatabase()
app.listen(port, () => {
  console.log(`AgriLens API listening on http://localhost:${port}`)
})
