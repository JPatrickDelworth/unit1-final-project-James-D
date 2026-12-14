import { useState } from 'react';
import { expansionInfo } from '../../data/expansion.js';
import ExpansionCard from './ExpansionCard';
import './ExpansionSection.css'


function ExpansionSection () {
    const [selectedExpansion, setSelectedExpansion] = useState(null);
    
    return (
        <div
            id="expansion-section"
            className={selectedExpansion !== null ? "has-expanded-card" : ""}
            onClick={() => setSelectedExpansion(null)}  
        >
            {expansionInfo.map((expansion, index) => (
                <ExpansionCard
                    key={expansion.name}
                    expansion={expansion}
                    expanded={selectedExpansion === index}
                    onClick={(event) => {
                        event.stopPropagation();
                        setSelectedExpansion(
                            selectedExpansion === index ? null : index
                        );
                    }}
                    />
            ))}
        </div>
    )
}

export default ExpansionSection
