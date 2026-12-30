import {useSearchParams,Link} from "react-router-dom";
import { useServices } from '../hooks/useServices.js'
import { useState } from 'react'
import "./DetailsPage.css"


function DetailsPage(){
    const services = useServices()
    const [name,setName] = useState('')
    const [phone,setPhone] = useState('')
    const [error,setError] = useState('')
    const [sent, setSent] = useState(false)
    const [searchParams] = useSearchParams()
    const serviceId = searchParams.get("service")
    const service = services.find((s)=> s.id === serviceId)
    const date = searchParams.get("date")
    const time = searchParams.get("time")


    const hebDate = new Date(`${date}T00:00`).toLocaleDateString('he-IL', {
        weekday: 'long',
        day: 'numeric',
        month: 'numeric',
    })

    async function confirmAppointment(){
        const nameRule = /^[א-תa-zA-Z '-]+$/
        const phoneRule = /^05\d{8}$/

        if(!nameRule.test(name) || name.trim().length < 2){
            setError('יש להזין שם באותיות בלבד ולהכיל לפחות 2 תווים')
            return
        }
        if(!phoneRule.test(phone)){
            setError('יש להזין מספר נייד בן 10 ספרות')
            return
        }
        setError('')

        try {
            const response = await fetch('http://localhost:3001/api/appointments', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({serviceId, date, time, name, phone}),
            })
            if (response.ok) {
                setSent(true)
            } else {
                setError('השרת לא הצליח לשמור את התור')
            }
        } catch {
            setError("אין חיבור לשרת, נסי שוב")
        }
    }



    if (sent) {
        return (
            <main className="landing-page">
                <h1>הבקשה התקבלה</h1>
                <h2>התור ממתין לאישור</h2>
                <Link to="/" className="btn">חזרה לדף הבית</Link>
            </main>
        )
    }

    return(
        <main className="landing-page">
            <h1>פרטי התור שבחרת:</h1>
            <div className="summary">
                <h2>{service?.name}</h2>
                <p> בתאריך: {hebDate}</p>
                <p> בשעה: {time}</p>
                <p> מחיר: {service?.price}</p>
            </div>

            <label htmlFor="name">שם</label>
                <input id="name"
                    value={name}
                    onChange={(e)=>setName(e.target.value)}
                />

            <label htmlFor="phone">טלפון</label>
            <input
                id="phone"
                type ="tel"
                value={phone}
                onChange={(e)=>setPhone(e.target.value)}
            />
            {error && <p role="alert">{error}</p>}
            <button type="button" className="btn btn-primary" onClick={confirmAppointment}>
                אישור התור
            </button>
            <Link to="/" className="btn">חזרה לדף הבית</Link>
        </main>
    )
}
export default DetailsPage