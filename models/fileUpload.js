let nodemailer = require('nodemailer');
let mongoose = require(`mongoose`);
require('dotenv').config();

let fileSchema = new mongoose.Schema({
    name: 
    {
        type: String,
        require: true,
    },
    imageUrl : 
    {
        type : String,
    },
    tags: 
    {
        type: String,
    },
    email: 
    {
        type: String,
    }
})
console.log("---> Hi <---");

// post middleware <-- ye ham schema aur model creation ke beech me likhnge 
// fileSchema.post('save', async function(doc) {
//     console.log("---> Hello <---");
//     try{
//         console.log("Doc: ",doc);

//         let transporter = nodemailer.createTransport({
//             host: process.env.MAIL_HOST,
//             auth : {
//                 user : process.env.MAIL_USER,
//                 pass : process.env.MAIL_PASSWORD,
//             },
//         });

//         console.log("Transporter: " , transporter);

//         // mail send kr rahe h
//         let info = await transporter.sendMail({
//             from : `Sharique`,
//             port: 587,
//             to : doc.email,
//             subject : "Testing the email service",
//             html : `<h1> Your file is successfully uploaded </h1> <p> File Name : ${doc.name} </p> <p> File URL : ${doc.imageUrl} </p>`,
//         })

//         console.log("Mail info : ", info);

//     }catch (err)
//     {
//         console.log("Error in sending email after file upload: ", err);
//     }
// }) 


module.exports = mongoose.model("File",fileSchema); 