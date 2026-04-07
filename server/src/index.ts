import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'

dotenv.config()

const app = express()
const port = Number(process.env.PORT ?? 3001)

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'ticket-api',
    timestamp: new Date().toISOString(),
  })
})

app.get('/api/tickets', (_req, res) => {
  res.json([
    {
      id: 'TKT-101',
      title: 'Investigate login timeout',
      priority: 'high',
      status: 'in_progress',
    },
    {
      id: 'TKT-102',
      title: 'Improve dashboard load time',
      priority: 'medium',
      status: 'open',
    },
    {
      id: 'TKT-103',
      title: 'Add audit trail export',
      priority: 'low',
      status: 'open',
    },
  ])
})

app.listen(port, () => {
  console.log(`API server running on http://localhost:${port}`)
})
