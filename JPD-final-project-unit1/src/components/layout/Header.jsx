import { useNavigate } from 'react-router';
import Button from '../ui/Button.jsx';
import './Layout.css'




function Header () {
    const navigate = useNavigate();

    return (
        <header id="header" className="HF-container">
            <h1 className="site-title">Final Fantasy XIV: Getting Started</h1>
            <nav className="button-container" aria-label="Main navigation">
                <Button onClick={() => navigate("/")} className="header-button">Home</Button>
                <Button onClick={() => navigate("/char")} className="header-button">Races & Jobs</Button>
                <Button onClick={() => navigate("/price")} className="header-button">Price & Fees</Button>
            </nav>
        </header>
    )


}


export default Header;
