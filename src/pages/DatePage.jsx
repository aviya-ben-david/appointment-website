import {useState} from "react";
import {useSearchParams,Link} from "react-router-dom";
import { useServices } from '../hooks/useServices.js'
import "./DatePage.css"

const hours = ['09:00', '11:00', '13:00', '15:00']

function DatePage(){
    const services = useServices()
    const [searchParams] = useSearchParams()
    const service = services.find((s)=> s.id === searchParams.get('service'))
    const[date,setDate] = useState('')
    const[time,setTime] = useState(null)
    const today = new Date().toLocaleDateString('en-CA')

    return(
        <main className="landing-page">
            <h1>בחרי תאריך ושעה עבור:</h1>
            <h2>{service?.name}</h2>
            <label htmlFor="date">תאריך:</label>
            <input
                id="date"
                type="date"
                min={today}
                value={date}
                onChange={(event)=> {
                    setDate(event.target.value)
                    setTime(null)}
                }
            />

            {date && (
                <div className="hours">
                    {hours.map((hour)=>
                        <button
                            key={hour}
                            type="button"
                            className="btn hour"
                            aria-pressed={time === hour}
                            onClick={() => setTime(hour)}
                        >
                            {hour}
                        </button>
                    )}

                </div>
            )}
        {time && (
        <Link to={`/appointment/details?service=${service?.id}&date=${date}&time=${time}`}
        className="btn btn-primary next-button">
        המשך</Link>
        )}

        <Link to="/appointment" className="back-link">חזרה לבחירת טיפול</Link>
        </main>
    )
}

export default DatePage