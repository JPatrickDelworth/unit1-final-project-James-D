import LogoContainer from "../../layout/LogoContainer.jsx"
import { useState } from 'react'
import { fees } from '../../data/fees.js'
import { subcomp } from '../../data/freeVPaid.js'
import { dataRegions } from '../../data/datacenters.js'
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
    const regions = Object.values(dataRegions);
    const [showUpgradePopup, setShowUpgradePopup] = useState(false);
    const [selectedRegion, setSelectedRegion] = useState(dataRegions.na);

    return (
        <main id="price-page">
            <div className="logo-container">
                <LogoContainer />
            </div>
            <section id="free-v-sub-comparison-container">
                <section id="fVp-comparison-table">
                    <h1 className="price-page-title">Free Trial vs Paid Subscription</h1>
                    <div id="comp-card-container">
                        {Object.entries(subcomp).map(([category, features]) => (
                            <div className="price-card" key={category}><h2 id="category-title">{category}</h2>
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

                </section>
                <section id="fees-container">
                    <h1 className="price-page-title"> Game Editions</h1>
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
                            <div id="upgrade-note-container">
                                <div id="upgrade-note-organization">
                                    <p id="info-symbol">ⓘ</p>
                                    <p id="upgrade-note">{fees.upgrade.note}</p>
                                </div>
                                <button id="upgrade-btn" onClick={() => setShowUpgradePopup(true)}> <strong>View Collector's Edition Upgrades</strong></button>
                                { showUpgradePopup && (
                                    <div className="popup-overlay" onClick={() => setShowUpgradePopup(false)}>
                                        <div id="upgrade-popup" onClick={(event) => event.stopPropagation()}>
                                            <div id="upgrade-title-container">
                                                <h1 className="price-page-title">Collector's Edition Digital Upgrades</h1>
                                                <p id="upgrade-subtitle">Purchasing The Complete Collector's Edition Includes All The Below Upgrades</p>
                                            </div>
                                                {fees.upgrade.editions.map((upgrade) => (
                                                    <div className="upgrade-card" key={upgrade.name}>
                                                        <div className="upgrade-header">
                                                            <h2 className="upgrade-title">{upgrade.name}</h2>
                                                            <span className="price-badge">{upgrade.price}</span>
                                                        </div>
                                                        
                                                        
                                                        <p className="upgrade-points"><strong>Includes:</strong></p>
                                                        <ul className="upgrade-points">
                                                            {upgrade.contains.map((item) => (
                                                                <li key={item}>{item}</li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                    </div>
                    <h1 className="price-page-title">Subscription Fees</h1>
                    <div className="price-card">
                        <table>
                            <thead>
                                <tr>
                                    <th>Tier</th>
                                    <th>Length</th>
                                    <th>Price</th>
                                    <th>Characters / Server</th>
                                    <th>Characters / Data Center</th>
                                </tr>
                            </thead>
                            <tbody>
                                {fees.subscription.map((subscription) => (
                                    subscription.subLength.map((length, index) => (
                                        <tr key={subscription.name}>
                                            <td>{subscription.tier}</td>
                                            <td>{length}</td>
                                            <td>{subscription.price[index]}</td>
                                            <td>{subscription.charPerSrvr}</td>
                                            <td>{subscription.charPerDC}</td>
                                        </tr>
                                    ))
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <h1 className="price-page-title">Services</h1>
                    <div id="services-container">
                        {fees.services.map((service) => (
                            <div className="service-card" key={service.name}>

                                <div className="service-header">
                                <h2 className="service-title">{service.name}</h2>
                                <span className='price-badge'>{service.price}</span>
                                </div>
                                <p className="service-description">{service.description}</p>
                            </div>
                        ))}
                        <div className="services-note-container">
                            <p className="service-blurb">* Free of charge if transferring to a Preferred+ World or if transferring from a Congested World to a Preferred World</p>
                            <p className="service-blurb">** Per retainer per month</p>
                            <p className="service-blurb">*** Per month</p>
                        </div>
                    </div>
                </section>
                <section id="region-container">
                    <h1 className="price-page-title">Data Centers</h1>
                    <div id="region-button-container">
                        {
                            regions.map((region) => (
                                <button className="region-button" key={region.region} onClick={() => setSelectedRegion(region)}>
                                    <strong>{region.region}</strong>
                                </button>
                            ))
                        }

                    </div>
                </section>
                <section id="server-container">
                    {
                        selectedRegion.datacenter.map((datacenter) => (
                           <div key={datacenter.name} className="datacenter-card">

                                <h2 className="datacenter-title">{datacenter.name}</h2>
                                
                                <div className="world-list">
                                    {
                                        datacenter.worlds.map ((world) => (
                                            <p key={world} className="world-name">
                                                {world}
                                            </p>
                                        ))
                                    }
                                </div>
                            </div>
                        ))
                    }  
                </section>
            </section>
        </main>
    );
}

export default Price;
