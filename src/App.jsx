import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage.jsx'
import PricesPage from './pages/PricesPage.jsx'
import MyAppointmentsPage from './pages/MyAppointmentsPage.jsx'
import AppointmentPage from "./pages/AppointmentPage.jsx"
import DatePage from "./pages/DatePage.jsx"
import DetailsPage from "./pages/DetailsPage.jsx"

function App() {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/prices" element={<PricesPage />} />
            <Route path="/appointment" element={<AppointmentPage />} />
            <Route path="/my-appointments" element={<MyAppointmentsPage />} />
            <Route path="/appointment/date" element={<DatePage />} />
            <Route path="/appointment/details" element={<DetailsPage />} />
        </Routes>
    )
}

export default App
