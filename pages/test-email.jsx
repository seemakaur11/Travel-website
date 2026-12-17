import React, { useState } from "react";
import axios from "axios";

function TestEmail() {
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const sendTestEmail = async () => {
        try {
            setLoading(true);
            setMessage("");

            const response = await axios.post("/api/send-email", {
                email: "kaursimran63538@gmail.com",
                name: "Simran",
            });

            if (response.data.success) {
                setMessage("Email sent successfully! 📧");
            }
        } catch (error) {
            console.error(error);

            setMessage(
                error.response?.data?.message ||
                "Failed to send email."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5 pt-5 text-center">
            <h2>Test Smart Traveller Email</h2>

            <button
                className="btn btn-primary mt-3"
                onClick={sendTestEmail}
                disabled={loading}
            >
                {loading ? "Sending..." : "Send Test Email"}
            </button>

            {message && (
                <p className="mt-3">
                    {message}
                </p>
            )}
        </div>
    );
}

export default TestEmail;