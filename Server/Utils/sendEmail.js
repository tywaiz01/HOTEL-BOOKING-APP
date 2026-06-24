import axios from "axios";

const sendEmail = async (to, subject, htmlContent) => {
    try {
        const response = await axios.post(
            "https://api.brevo.com/v3/smtp/email",
            {
                sender: {
                    name: "SwiftStay",
                    email: process.env.SENDER_EMAIL,
                },
                to: [
                    {
                        email: to,
                    },
                ],
                subject,
                htmlContent,
            },
            {
                headers: {
                    accept: "application/json",
                    "content-type": "application/json",
                    "api-key": process.env.BREVO_API_KEY,
                },
            }
        );

        console.log("✅ Email sent:", response.data);

        return response.data;
    } catch (error) {
        console.error(
            "❌ Brevo API Error:",
            error.response?.data || error.message
        );
        throw error;
    }
};

export default sendEmail;