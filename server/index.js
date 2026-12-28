import express from 'express'
import cors from 'cors'
import { services } from './services.js'

const app = express()
app.use(cors({ origin: 'http://localhost:5173' }))
const PORT = 3001

app.get('/api/services',(req,res)=>{
    res.json(services)
})

app.use(express.json())
const appointments = []

app.post('/api/appointments',(req,res)=>{
    appointments.push({...req.body,status:'pending'})
    res.status(201).json({message:'התקבל'})
})

app.get('/api/appointments',(req,res)=>{
    res.json(appointments)
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})