import { useState } from 'react'
import LogoContainer from "../../layout/LogoContainer"
import CharCard from "./CharCard.jsx"
import { playableRaces } from "../../data/characters.js";
import { jobs } from '../../data/jobs.js'
import JobCard from "./JobCard.jsx"
import Button from "../../ui/Button.jsx"
import './CharNClass.css'


function CharNClassPage() {
    const [selectedRace, setSelectedRace] = useState(playableRaces[0]);
    const [selectedJob, setSelectedJob] = useState(jobs.mainJobs[0]);
    const [showJobCard, setShowJobCard] = useState(false);
    const combatJobs = [...jobs.mainJobs, ...jobs.limitedJobs];

    return (
        <main id="charNclass-page">
            <div className="logo-container">
                <LogoContainer />
            </div>
            <section id="race-container">
                <h1>Playable Races</h1>
                <div id="all-races-container">
                    <div id="race-choice-container">
                        {playableRaces.map((race) => (
                            <Button
                                key={race.name}
                                className={`race-button ${selectedRace.name === race.name ? "active" : ""}`}
                                onClick={() => setSelectedRace(race)}
                            >
                                {race.name}
                            </Button>
                        ))}
                    </div>
                    <div id="race-info-container" className="card-style" key={selectedRace.name}>
                        <CharCard character={selectedRace}/>
                    </div>
                </div>
            </section>
            <section id="class-container">
                <h1>Jobs</h1>
                <div>
                    {showJobCard && (
                        <div className="popup-overlay" onClick={() => setShowJobCard(false)}>
                            <div id="job-card" className="card-style" onClick={(event) => event.stopPropagation()}>
                                <JobCard job={selectedJob} />
                            </div>
                        </div>
                    )}
                </div>
                <div className="class-row">
                    {combatJobs.map((job) => (
                        <Button
                            key={job.name}
                            className={`job-button ${showJobCard && selectedJob.name === job.name ? "active" : ""}`}
                            onClick={() => {
                                setSelectedJob(job);
                                setShowJobCard(true);
                            }}
                        >
                            <img src={job.icon} alt={job.main} />
                        </Button>
                    ))}
                </div>
            </section>

        </main>
    );


}


export default CharNClassPage;
