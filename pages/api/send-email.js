import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
    },
});

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            message: "Method not allowed",
        });
    }

    try {
        const { email, name } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required",
            });
        }

        await transporter.sendMail({
            from: `"Smart Traveller" <${process.env.GMAIL_USER}>`,
            to: email,
            subject: "Your Smart Traveller Trip Plan is Ready!",
            html: `
                <div style="font-family: Arial, sans-serif; line-height: 1.6;">
                    <h2 style="color: #173f6b;">
                        Hello ${name || "Traveller"}!
                    </h2>

                    <p>
                        Your Smart Traveller trip plan has been successfully
                        generated.
                    </p>

                    <p>
                        Please log in to your Smart Traveller account to view
                        your personalized itinerary.
                    </p>

                    <p>
                        Happy Travelling! ✈️
                    </p>

                    <strong>
                        Team Smart Traveller
                    </strong>
                </div>
            `,
        });

        return res.status(200).json({
            success: true,
            message: "Email sent successfully",
        });
    } catch (error) {
        console.error("Email sending error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to send email",
            error: error.message,
        });
    }
}