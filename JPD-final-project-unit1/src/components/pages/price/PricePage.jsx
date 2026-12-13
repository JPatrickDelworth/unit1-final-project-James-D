import LogoContainer from "../../layout/LogoContainer"
import './PricePage.css'



function PricePage() {

    return (
        <div id="price-page">
            <div className="logo-container">
                <LogoContainer id="logo" />
            </div>
            <div id="free-v-sub-comparison-container">
                <div id="fVp-comparison-table">
                    [FREE V SUB COMPARISON TABLE PLACEHOLDER]
                </div>
            </div>
            <div id="fees-container">
                <div id="fees-table">
                    [FEES TABLE PLACEHOLDER]
                </div>
            </div>
            <div id="server-info-container">
                <div id="region-selection-container">
                    [REGION SELECTION PLACEHOLDER]
                </div>
                <div id="server-container">
                    <div id="NA-servers">
                        [NORTH AMERICA SERVER PLACEHOLDER]
                    </div>
                    <div id="EU-servers">
                        [EUROPE SERVER PLACEHOLDER]
                    </div>
                    <div id="OC-servers">
                        [OCEANIA SERVERR PLACEHOLDER]
                    </div>
                    <div id="JP-servers">
                        [JAPAN SERVER PLACEHOLDER]
                    </div>
                </div>
            </div>
        </div>
    );


}


export default PricePage;