import { useState } from "react";
import "./Contact.css";
import useWindowWidth from "../hooks/useWindowWidth";

function Contact() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const width = useWindowWidth();

    const handleSubmit = (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");

        if (!name || !email || !message) {
            setError("Please fill all fields.");
            return;
        }

        if (!email.includes("@")) {
            setError("Please enter a valid email.");
            return;
        }

        setSuccess("Message sent successfully!");

    };

    return (
        <section className="contact" id="contact">

            <h2>Contact Me</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                />

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email"
                />

                <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Your Message"
                    rows="5"
                ></textarea>

                {error && (
                    <p className="error">
                        {error}
                    </p>
                )}

                {success && (
                    <p className="success">
                        {success}
                    </p>
                )}

                <button type="submit">
                    Send Message
                </button>

            </form>

        </section>
    );
}

export default Contact;