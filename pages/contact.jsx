
import React, { useState } from "react";
import Link from "next/link";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import styles from "../styles/Contact.module.css";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));

        setError("");
        setSubmitted(false);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!formData.name || !formData.email || !formData.message) {
            setError("Please fill in all fields.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setSubmitted(false);

            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Failed to send message.");
            }

            setSubmitted(true);

            setFormData({
                name: "",
                email: "",
                message: "",
            });
        } catch (error) {
            console.error("Contact form error:", error);
            setError(
                "Unable to send your message. Please try again later."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.page}>
            <Navbar />

            <main>
                {/* Hero Section */}
                <section className={styles.hero}>
                    <div className={styles.heroContent}>
                        <p className={styles.heroSmallTitle}>
                            SMART TRAVELLER
                        </p>

                        <h1>Contact Us</h1>

                        <p>
                            Have a question or need help with your travel
                            planning? We are here to help.
                        </p>
                    </div>
                </section>

                {/* Contact Information */}
                <section className={styles.contactSection}>
                    <div className={styles.container}>
                        <div className={styles.sectionHeading}>
                            <p>GET IN TOUCH</p>

                            <h2>How can we help you?</h2>

                            <span>
                                Smart Traveller is designed to make travel
                                planning simple, personalized and organized.
                            </span>
                        </div>

                        <div className={styles.infoGrid}>
                            <div className={styles.infoCard}>
                                <div className={styles.icon}>📍</div>

                                <h3>Travel Planning</h3>

                                <p>
                                    Need help understanding how to create and
                                    manage your personalized travel plan?
                                    Explore the trip planning features of
                                    Smart Traveller.
                                </p>

                                <Link
                                    href="/"
                                    className={styles.cardLink}
                                >
                                    Plan Your Trip →
                                </Link>
                            </div>

                            <div className={styles.infoCard}>
                                <div className={styles.icon}>✈️</div>

                                <h3>My Trips</h3>

                                <p>
                                    Already created a trip? You can view your
                                    saved travel plans and manage them from
                                    the My Trips section.
                                </p>

                                <Link
                                    href="/myTrips"
                                    className={styles.cardLink}
                                >
                                    View My Trips →
                                </Link>
                            </div>

                            <div className={styles.infoCard}>
                                <div className={styles.icon}>💬</div>

                                <h3>Project Support</h3>

                                <p>
                                    For questions, suggestions or feedback
                                    related to the Smart Traveller project,
                                    use the contact form below.
                                </p>

                                <span className={styles.cardText}>
                                    Send Your Message
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contact Form */}
                <section className={styles.formSection}>
                    <div className={styles.formContainer}>
                        <div className={styles.formIntro}>
                            <p>CONTACT FORM</p>

                            <h2>Send us a message</h2>

                            <span>
                                Fill in the details below and share your
                                question, suggestion or feedback.
                            </span>
                        </div>

                        {submitted && (
                            <div className={styles.successMessage}>
                                Thank you for contacting us! Your message has
                                been sent successfully.
                            </div>
                        )}

                        {error && (
                            <div className={styles.errorMessage}>
                                {error}
                            </div>
                        )}

                        <form
                            className={styles.form}
                            onSubmit={handleSubmit}
                        >
                            <div className={styles.formRow}>
                                <div className={styles.inputGroup}>
                                    <label htmlFor="name">
                                        Your Name
                                    </label>

                                    <input
                                        id="name"
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        required
                                    />
                                </div>

                                <div className={styles.inputGroup}>
                                    <label htmlFor="email">
                                        Email Address
                                    </label>

                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        required
                                    />
                                </div>
                            </div>

                            <div className={styles.inputGroup}>
                                <label htmlFor="message">
                                    Your Message
                                </label>

                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message here..."
                                    rows="6"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className={styles.submitButton}
                                disabled={loading}
                            >
                                {loading ? "Sending..." : "Send Message"}
                            </button>
                        </form>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default Contact;

