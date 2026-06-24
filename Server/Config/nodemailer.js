import nodemailer from  'nodemailer'



// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
     user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

transporter.verify((error, success) => {
    if (error) {
        console.log("SMTP Error:", error.message);
    } else {
        console.log("SMTP Server is ready to send emails");
    }
});

export default transporter