import LogoContainer from "../../layout/LogoContainer"
import Gallery from '../../layout/Gallery.jsx'
import ExpansionSection from './ExpansionSection.jsx'
import { hook } from '../../data/overview.js'
import plotHook from '../../../assets/hook/Hook Image.png'
import './HomePage.css'

function HomePage() {

    return (
        <div id="home-page">
            <div className="logo-container">
                <LogoContainer />
            </div>
            <div id="overview" className="hook-text">
                <p className="hook">{hook.gameplay}</p>
            </div>
            <div id="img-hook">
                <img src={plotHook} id="personal-image" alt="Schelt Adalweise" />
            </div>
            <div id="plot-hook" className="hook-text">
                <p className="hook">{hook.plot}</p>
            </div>
            <div className="gallery-container">
                <Gallery />
            </div>
            <div id="expansion-container">
                    <h1>Base Game and Expansions</h1>
                <div id="expansion-card-container">
                    <ExpansionSection />
                </div>
            </div>

        </div>
    );


}


export default HomePage;
