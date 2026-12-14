import logo from '../../assets/logos/FFXIV Logo V3.png';
import './Layout.css';

function LogoContainer() {
    return (
        <div id="logo-container">
            <img src={logo} id="logo" alt="Final Fantasy XIV Title Logo" />

        </div>
        
    )
}

export default LogoContainer