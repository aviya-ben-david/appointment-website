import './LandingPage.css'
import Photos from '../components/Photos.jsx'
import { Link } from 'react-router-dom'


function LandingPage() {
    return (
        <main className="landing-page">
            <h1>קביעת תור לציפורניים</h1>
            <div className="landing-buttons">
                <Link  to="/appointment" className="btn btn-primary">קביעת תור</Link>
                <button type="button" className="btn">התורים שלי</button>
                <Link to="/prices" className="btn">מחירון</Link>
            </div>
            <h2>עבודות שלי</h2>
            <Photos />
        </main>
    )
}

export default LandingPage
