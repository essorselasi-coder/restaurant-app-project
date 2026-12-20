import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())
app.get('/', (req, res) => {
  res.send('Restaurant API is running')
})
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Restaurant API is running' })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})