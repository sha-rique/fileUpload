let nodemailer = require('nodemailer');
require('dotenv').config();

let sendEmail = async (email) => {
    try {
        let transporter = nodemailer.createTransport({
            host: process.env.MAIL_HOST,
            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASSWORD,
            },
        });

        // await transporter.verify();
        // console.log("✅ Transporter is ready. ");
        console.log("Transporter: ", transporter);

        // mail send kr rahe h
        let info = await transporter.sendMail({
            from: `Sharique`,
            port: 587,
            // secure: false, 
            to: email,
            subject: "Testing the email service",
            html: `<h1> Your file is successfully uploaded </h1> <p> helllloooooooo </p> `
        })

        console.log("Mail info : ", info);

    } catch (err) {
        console.log("Error in sending email after file upload: ", err);
    }
}

module.exports = sendEmail;