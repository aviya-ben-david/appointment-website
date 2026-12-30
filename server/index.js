import express from 'express'
import cors from 'cors'
import { services } from './services.js'

const app = express()
app.use(cors({ origin: ['http://localhost:5173', 'http://192.168.1.129:5173'] }))
const PORT = 3001

app.get('/api/services',(req,res)=>{
    res.json(services)
})

app.use(express.json())
const appointments = []

app.post('/api/appointments',(req,res)=>{
    const {date,time} = req.body
    const taken = appointments.some((s)=> s.date === date && s.time === time && s.status !== 'rejected')

    if(taken){return res.status(409).json({ message: 'השעה כבר תפוסה' })}
    appointments.push({...req.body,status:'pending'})
    res.status(201).json({message:'התקבל'})
})

app.get('/api/appointments',(req,res)=>{
    res.json(appointments)
})

app.get('/api/taken-times',(req,res)=>{
    const times = appointments.filter((a)=> a.date === req.query.date && a.status !== 'rejected')
            .map((a)=> a.time)
    res.json(times)
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})