import { Link } from 'react-router-dom'
import { useServices } from '../hooks/useServices.js'
import './PricesPage.css'

function PricesPage() {
    const services = useServices()
    return (
        <main className="landing-page">
            <h1>מחירון</h1>
            <ul className="price-list">
                {services.map((service) => (
                    <li key={service.id}>
                        <span>{service.name}</span>
                        <strong>{service.price}₪</strong>
                    </li>
                )) }
            </ul>

            <Link to="/" className="btn">בחזרה לדף הבית</Link>
        </main>
    )
}

export default PricesPage