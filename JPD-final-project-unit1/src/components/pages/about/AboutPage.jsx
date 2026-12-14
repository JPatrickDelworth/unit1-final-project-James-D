import { useState, useEffect } from 'react'
import LogoContainer from "../../layout/LogoContainer"
import Button from '../../ui/Button.jsx'
import { aboutMe } from '../../data/aboutme.js'
import './AboutPage.css'



function AboutPage() {
    const maxComments = 20;
    const sampleComments = [
        {
            name: "Heironymus Bosch",
            email: "hgbosch@yesThisIsPurgatory.com",
            comment: "Your quaint little attempt at a website has temporarily quelled the horrific visage of the netherworld that plagues my canvas.",
            date: "November 14, 1485  \u2022 3:07 AM"
        },
        {
            name: "The McGriddle",
            email: "breakfastbitch@imluvinit.com",
            comment: "Eat me, and know heartburn.",
            date: "December 09, 2026  \u2022 10:17 PM"
        }
    ];

    const [comments, setComments] = useState(() => {
        const savedComments = localStorage.getItem("comments");

        if(savedComments) {
            return JSON.parse(savedComments);
        }

        return sampleComments;
    });

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        comment: ""
    });

    const [validationMessage, setValidationMessage] = useState("");

    useEffect(() => {
        localStorage.setItem("comments", JSON.stringify(comments));
    }, [comments]);

    const handleSubmit = (event) => {
        event.preventDefault();

        const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
        if (
            formData.name.trim() === "" || 
            formData.email.trim() === "" || 
            formData.comment.trim() === ""
        ) {
            setValidationMessage("Error. Empty field detected. Please complete all fields before submitting.");
            return;
        }
        if (!emailIsValid) {
            setValidationMessage("Error. Invalid email. Please enter a valid email address.");
            return;
        }

        const now = new Date();

        const currentDate = 
            now.toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric"
            }) + " \u2022 " +
            now.toLocaleTimeString ("en-US", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true
            });

        setComments([
            {
                name: formData.name,
                email: formData.email,
                comment: formData.comment,
                date: currentDate
            },
            ...comments
        ]);
        setFormData({
            name: "",
            email: "",
            comment: ""
        })

    }

    return (
        <main id="about-page">
            <div className="logo-container">
                <LogoContainer />
            </div>
            <section id="about-info-container">
                <div>
                    <h1 id="about-title">About Me</h1>
                </div>
                <div id="about-text-container">
                    <div id="about-text" className="card-style">{aboutMe}</div>
                </div>
            </section>
            <section id="form-box-container" className="card-style">
                <div id="submission-form-title-container">
                    <h2 id="submission-form-title">Visitor Reply Submission Form</h2>
                </div>
                <div id="form-container">
                    <form className="form" onSubmit={handleSubmit} noValidate>
                        <div id="id-form-container">
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Name"
                                value={formData.name}
                                onChange={(event) => {
                                    setFormData({
                                        ...formData,
                                        name: event.target.value
                                    });
                                }}
                                required
                            />
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={(event) => {
                                    setFormData({
                                        ...formData,
                                        email: event.target.value
                                    });
                                }}
                                required
                                />
                        </div>
                        <textarea 
                            id="message"
                            name="message"
                            rows="10"
                            cols="30"
                            placeholder="Comments..."
                            value={formData.comment}
                                onChange={(event) => {
                                    setFormData({
                                        ...formData,
                                        comment: event.target.value
                                    });
                                }}
                            required
                        />
                        <Button id="submit-button" type="submit">Submit</Button>
                    </form>
                    {validationMessage !== "" && (
                        <div 
                            className="validation-overlay" 
                            onClick={() => setValidationMessage("")}
                        >
                            <div 
                                className="validation-modal card-style"
                                role="dialog" aria-modal="true"
                                onClick={(event) => event.stopPropagation()}
                            >
                                <p>{validationMessage}</p>
                                <Button id="close" onClick={() => setValidationMessage("")}>
                                    Close
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </section>
            <section id="comment-container">
                <h2 id="comments-title">Visitor Comments</h2>
                <div id="comments-list" className="card-style">
                    {comments.slice(0, maxComments).map((comment, index) => (
                        <div className="comment-card" key={index}>
                            <div className="comment-header">
                                <div className="comment-name-data">{comment.name}</div>
                                <div className="comment-date">{comment.date}</div>
                            </div>
                            <p className="comment-text-data">{comment.comment}</p>
                        </div>
                    ))}                    
                </div>
            </section>

        </main>
    );


}


export default AboutPage;
