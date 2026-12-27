import express from 'express'
import cors from 'cors'
import { services } from './services.js'

const app = express()
app.use(cors({ origin: 'http://localhost:5173' }))
const PORT = 3001

app.get('/api/health', (req, res) => {
    res.json({ message: 'השרת עובד' })
})

app.get('/api/services',(req,res)=>{
    res.json(services)
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})