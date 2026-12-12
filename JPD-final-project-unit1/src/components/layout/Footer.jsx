import { useNavigate } from 'react-router';
import './Layout.css'



function Footer() {
    const navigate = useNavigate();

    return (
        <div id="footer" className="HF-container">
            <div className="button-container">
                <button onClick={() => navigate("/about")} className="header-button">About</button>
            </div>
            <div id="copyright-container">&copy; J Patrick Delworth 2026</div>
        </div>
    );
}

export default Footer