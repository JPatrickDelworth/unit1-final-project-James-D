import LogoContainer from "../../layout/LogoContainer"
import './AboutPage.css'



function AboutPage() {

    return (
        <div id="about-page">
            <LogoContainer />
            <div id="about-info-container">
                <div id="about-title-container">
                    <div id="about-title">About Me</div>
                </div>
                <div id="about-text-container">
                    <div id="about-text">[About Me Info]</div>
                </div>
            </div>
            <div id="form-box-container">
                <div id="submission-form-title-container">
                    <div id="submission-form-title">Visitor Reply Submission Form</div>
                </div>
                <div id="form-container">
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Name" 
                        required
                    />
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Email"
                        required
                        />
                </div>
                <textarea 
                    id="message"
                    name="message"
                    rows="10"
                    cols="30"
                    placeholder="Comments..."
                    required
                />
                <input id="submit-button" type="submit" value="Submit" />
            </div>
            <div id="comment-container">
                <div id="comments-title">Visitor Comments</div>
                <div id="comments-list">
                    [PLACEHOLDER COMMENTS SECTION]                    
                </div>
            </div>

        </div>
    );


}


export default AboutPage;