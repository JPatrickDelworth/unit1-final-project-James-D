import { useNavigate } from 'react-router';
import './Layout.css'



function Header () {
    const navigate = useNavigate();

    return (
        <header id="header" className="HF-container">
            <nav className="button-container" aria-label="Main navigation">
                <button onClick={() => navigate("/")} className="header-button">Home</button>
                <button onClick={() => navigate("/char")} className="header-button">Races & Jobs</button>
                <button onClick={() => navigate("/price")} className="header-button">Price & Fees</button>
            </nav>
        </header>
    )


}


export default Header;
