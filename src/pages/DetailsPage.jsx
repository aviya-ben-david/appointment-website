import {useSearchParams,Link} from "react-router-dom";
import { useServices } from '../hooks/useServices.js'
import "./DetailsPage.css"


function DetailsPage(){
    const services = useServices()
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

    return(
        <main className="landing-page">
            <h1>פרטי התור שבחרת:</h1>
            <div className="summary">
                <h2>{service?.name}</h2>
                <p> בתאריך: {hebDate}</p>
                <p> בשעה: {time}</p>
                <p> מחיר: {service?.price}</p>
            </div>

            <Link to="/" className="btn">חזרה לדף הבית</Link>
        </main>
    )
}
export default DetailsPage