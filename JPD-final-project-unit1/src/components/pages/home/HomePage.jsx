import LogoContainer from "../../layout/LogoContainer"
import Gallery from '../../layout/Gallery.jsx'
import ExpansionSection from './ExpansionSection.jsx'
import { hook } from '../../data/overview.js'
import plotHook from '../../../assets/hook/Hook Image.png'
import './HomePage.css'

function HomePage() {

    return (
        <main id="home-page">
            <div className="logo-container">
                <LogoContainer />
            </div>
            <section id="overview">
                <p className="hook card-style">{hook.gameplay}</p>
            </section>
            <div id="img-hook">
                <img src={plotHook} id="personal-image" alt="Schelt Adalweise" />
            </div>
            <section id="plot-hook">
                <p className="hook card-style">{hook.plot}</p>
            </section>
            <div>
                <Gallery />
            </div>
            <section id="expansion-container">
                    <h1>Base Game and Expansions</h1>
                <p className="expansion-subtitle">Explore the major expansions that shape the world of Final Fantasy XIV.</p>
                <div className="expansion-divider" aria-hidden="true"></div>
                <div id="expansion-card-container">
                    <ExpansionSection />
                </div>
            </section>

        </main>
    );


}


export default HomePage;
