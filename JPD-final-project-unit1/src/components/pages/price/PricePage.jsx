import LogoContainer from "../../layout/LogoContainer.jsx"
import { fees } from '../../data/fees.js'
import { subcomp } from '../../data/freeVPaid.js'
import './PricePage.css'



function Price () {
    const renderValue = (value) => {
        if(typeof value === "boolean") {
            return value ? (
               <span className="checkmark">✔</span> 
            ) : (
                <span className="x-mark">✖</span>
            );
        }

        if(Array.isArray(value)) {
          return value.join(", ")
        }
        return value;
    }


    return (
        <div id="price-page">
            <LogoContainer />
            <div id="free-v-sub-comparison-container">
                <div id="fVp-comparison-table">
                    <h2 className="price-page-title">Free Trial vs Paid Subscription</h2>
                    <div id="comp-card-container">
                        {Object.entries(subcomp).map(([category, features]) => (
                            <div className="price-card" key={category}><h3 id="category-title">{category}</h3>
                                <div className="comparison-header">
                                    <span>Feature</span>
                                    <span className= "free-v-paid">Free Trial</span>
                                    <span className= "free-v-paid">Subscription</span>
                                </div>
                                {
                                    features.map((item) => (
                                        <div className="comparison-row" key={item.feature}>
                                            <span>{item.feature}</span>
                                            <span className= "free-v-paid">{renderValue(item.free)}</span>
                                            <span className="free-v-paid">{renderValue(item.paid)}</span>
                                        </div>
                                    ))
                                }
                            </div>
                        ))}
                    </div>
                    <div id="alignment-container">
                        <div className="services-note-container">
                            <p className="service-blurb">*Max depends on subscription plan</p>
                            <p className="service-blurb">**Per character and per retainer</p>
                        </div>
                    </div>

                </div>
                <div id="fees-container">
                    <h2 className="price-page-title"> Game Editions</h2>
                    <div className="price-card">
                        <table>
                            <thead>
                                <tr>
                                    <th>Edition</th>
                                    <th>Price</th>
                                    <th>Includes</th>
                                </tr>
                            </thead>
                            <tbody>
                                {fees.gameCost.map((game) => (
                                    <tr key={game.name}>
                                        <td>{game.name}</td>
                                        <td>{game.price}</td>
                                        <td>{game.contains}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        
                    </div>
                    
                    
                    
                </div>
                
                
            </div>
        </div>
    );
}

export default Price;