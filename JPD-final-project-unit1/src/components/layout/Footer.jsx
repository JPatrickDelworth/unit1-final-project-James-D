import { useNavigate } from 'react-router';
import './Layout.css'



function Footer() {
    const navigate = useNavigate();

    return (
        <footer id="footer" className="HF-container">
            <nav className="button-container" aria-label="Footer navigation">
                <button onClick={() => navigate("/about")} className="header-button">About</button>
            </nav>
            <div id="copyright-container">&copy; J Patrick Delworth 2026</div>
        </footer>
    );
}

export default Footer
