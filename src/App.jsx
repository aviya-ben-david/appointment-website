import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage.jsx'
import PricesPage from './pages/PricesPage.jsx'
import AppointmentPage from "./pages/AppointmentPage.jsx"

function App() {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/prices" element={<PricesPage />} />
            <Route path="/appointment" element={<AppointmentPage />} />
        </Routes>
    )
}

export default App
