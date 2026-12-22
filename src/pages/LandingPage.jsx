import './LandingPage.css'
import Photos from '../components/Photos.jsx'

function LandingPage() {
    return (
        <main className="landing-page">
            <h1>קביעת תור לציפורניים</h1>
            <div className="landing-buttons">
                <button type="button" className="btn btn-primary">קביעת תור</button>
                <button type="button" className="btn">התורים שלי</button>
                <button type="button" className="btn">מחירון</button>
            </div>
            <h2>מהעבודות שלי</h2>
            <Photos />
        </main>
    )
}

export default LandingPage
