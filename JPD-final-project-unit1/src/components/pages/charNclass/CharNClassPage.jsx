import { useState } from 'react'
import LogoContainer from "../../layout/LogoContainer"
import CharCard from "./CharCard.jsx"
import { playableRaces } from "../../data/characters.js";
import { jobs } from '../../data/jobs.js'
import JobCard from "./JobCard.jsx"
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
                        {
                            playableRaces.map((race) => (
                                <button
                                    key={race.name}
                                    className="race-button"
                                    onClick={() => setSelectedRace(race)}
                                >
                                    {race.name}
                                </button>
                            ))
                        }
                    </div>
                    <div id="race-info-container" key={selectedRace.name}>
                        <CharCard character={selectedRace}/>
                    </div>
                </div>
            </section>
            <section id="class-container">
                <h1 id="job-title">Jobs</h1>
                <div id="classes">
                    {
                        showJobCard && (
                                <div className="popup-overlay" onClick={() => setShowJobCard(false)}>
                                    <div id="job-card" onClick={(event) => event.stopPropagation()}>
                                        <JobCard job={selectedJob} />
                                    </div>
                                </div>
                            )
                    }
                </div>
                <div className="class-row">
                    {combatJobs.map((job) => (
                        <button
                            key={job.name}
                            className="job-button"
                            onClick={() => {
                                setSelectedJob(job);
                                setShowJobCard(true);
                            }}
                        >
                            <img src= {job.icon} alt= {job.main} />
                        </button>
                    ))}
                </div>
            </section>

        </main>
    );


}


export default CharNClassPage;
