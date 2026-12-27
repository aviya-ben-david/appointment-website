import {Link} from "react-router-dom";
import {useState} from "react";
import { useServices } from '../hooks/useServices.js'
import "./AppointmentPage.css"


function AppointmentPage(){
    const [selectedId, setSelectedId] = useState(null)
    const services = useServices()

    return(
        <main className='landing-page'>
            <h1>בחר את השירות הרצוי:</h1>
            <ul className="service-list">
                {services.map((service)=>
                    <li key={service.id}>
                        <button
                            type="button"
                            className="service-button"
                            aria-pressed={selectedId === service.id}
                            onClick={()=>setSelectedId(service.id)}
                        >
                            <span>{service.name}
                                <small> · {service.duration} דק׳</small>
                            </span>
                            <strong>{service.price} ₪</strong>
                        </button>
                    </li>
                )}
            </ul>
            {selectedId && <Link
                to={`/appointment/date?service=${selectedId}`}
                className="btn btn-primary next-button">
                המשך
            </Link>}
            <Link to="/" className="btn">בחזרה לדף הבית</Link>
        </main>
    )
}
export default AppointmentPage