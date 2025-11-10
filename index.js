// app creatiion
let express = require('express');
let app= express();

// PORT findout krna
require('dotenv').config();
let PORT= process.env.PORT || 8080;

// db se connection
app.use(express.json())
// let db = require(`./config/database`);
// db.connect()


// cloudnary se connect krna
let cloudinary = require(`./config/cloudinary`) 
let fileUpload= require(`express-fileupload`); // <-- hame file upload krne ke liye ek middleware install karnege... such as
                                               // <-- express file upload
app.use(fileUpload(
    {
        useTempFiles : true,
        tempFileDir :'/tmp/'
    }
));
cloudinary.cloudinaryConnect();

// api routes mount krna. aur middleware add karna
let apiRoutes = require(`./routes/fileUpload`);
app.use(`/api/v1/fileUpload`,apiRoutes);

// serverse activate karna

app.listen(PORT, () => {
    console.log(`Server running at port : ${PORT}`);
})
app.get('/',(req,res) => {
    res.send(`Hi there!`);
})

