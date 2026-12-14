import './JobCard.css'

function JobCard (props) {

    return (
        <div id="jobCard">
            <div id="bg-container">
                <img src={props.job.art} alt={props.job.name} />
            </div>
            <div id="job-info">
                <h2 id="job-title">{props.job.name}</h2>
                <div id="job-stats">
                    <p className="job-points"><b>Class:</b> {props.job.base}</p>
                    <p className="job-points"><b>Weapon</b>: {props.job.weapon}</p>
                    <p className="job-points"><b>Position</b>: {props.job.position}</p>
                    <p className="job-points"><b>Expansion</b>: {props.job.expansion}</p>
                </div>
                <div id="description-container">
                    <p id="job-description">{props.job.description}</p>
                </div>
            </div>
        </div>
    )
}

export default JobCard;
