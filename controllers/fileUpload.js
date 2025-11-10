
let File = require('../models/fileUpload')
let cloudinary = require('cloudinary').v2;
let sendEmail = require('../utils/emailSender');

// local file upload funtion,
// ye client ke path se media fetch krta h... aur us media ko server ke ek path pr rekh deta h
// 

let all_check = (name, email, tag, res) => {
    if (!name) {
        return res.status(400).json({
            success: false,
            message: `Name filed cannot be empty while uploading image`,
        })
    }
    else if (!tag) {
        return res.status(400).json({
            success: false,
            message: `Tag filed cannot be empty while uploading image`
        })
    }
    else if (!email) {
        return res.status(400).json({
            success: false,
            message: `Email filed cannot be empty while uploading image`
        })
    }

    return 1;

}

exports.localFileUpload = async (req, res) => // <-- this file upload function is only using js
{
    try {
        // req ki body me se file nikalenge
        let data = req.files.file_ka_naam;
        console.log(data)

        // file nikaalne ke baad hm isko upload kr denge... with the use of 
        // __dirname  <-- iska mtlb h ki, jo bhi current directory name 

        // this the example name of the file that i'm uploading IMG-20250918-WA0008.jpeg (split krne pr... 1 index pr ye value padi hogi)
        let path = __dirname + "/files/" + Date.now() + `.${data.name.split('.')[1]}` // <-- ye krne se ... new file jo bhi hoga .. wo abhi ke date ke name se store ho jayega
        console.log(`Path: ${path}`);
        // ab hm us file ko move karayenge...
        data.mv(path, (err) => {
            console.log(err);
        })

        res.status(200).json({
            success: true,
            message: `File uploaded successfully`
        });

    }
    catch (err) {
        // console.log(path);
        console.log(err);
        res.status(500).json({
            success: false,
            message: "File upload failed",
            error: err.message,
        });
    }
}

let file_formate_supported = (format, supported_types) => {
    return supported_types.includes(format);
}

let uploadFileToCloudinary = async (file, folder, quality) => {
    console.log("saldkjalsdkf <-------   ");
    console.log(file.tempFilePath);
    let option = { folder };
    if(quality)
    {
        option.quality=quality; // <-- hamne quality ka bhi filed select kr liya isme..
    }
     
    option.resource_type = "auto" // <-- ye chij krne se... jo kuch bhi upload karnege... to cloudinary usko auotmaticly detect karega
    // <-- ki file type kya h!!
    return await cloudinary.uploader.upload(file.tempFilePath, option);
}

exports.imageupload = async (req, res) => //// <-- this image upload function is only using js
{
    try {
        const { name, tag, email } = req.body;
        if (!all_check(name, email, tag)) return;

        // file fetch krna
        let data = req.files.imageFile;
        // supported files
        let supported_types = ['jpeg', 'jpg', 'png'];
        let format = data.name.split('.')[1];
        console.log(format);
        if (!file_formate_supported(format, supported_types)) {
            return res.status(401).json({
                success: false,
                message: `Image file formate not supported`,
            })
        }

        // file uploade krna
        let responce = await uploadFileToCloudinary(data, "2nd_Nov_2025");
        console.log(responce);

        // db me entry store karenge
        // let fileData = await File.create({
        //     name,
        //     tags,
        //     email,
        //     imageUrl: responce.secure_url
        // })

        let mail = await sendEmail(email)
        console.log(mail);


        return res.status(200).json({
            success: true,
            message: `Image uploded successfully`,
            imageurl: responce.secure_url,
        })
    }
    catch (error) {
        return res.status(400).json({
            success: true,
            message: 'Unknow Error while uploading the image',
            error: error
        })

    }
}


exports.videoUpload = async (req, res) => {

    try {
        let { name, tag, email } = req.body;
        if (!all_check(name, email, tag)) return;

        let video = req.files.videoFile;
        let supported_types = ['mp4', 'mov'];
        let formate = video.name.split('.')[1];
        if (!file_formate_supported(formate, supported_types)) {
            return res.status(400).json({
                success: false,
                message: `Vidro formate is not supported`
            })
        }

        let responce = await uploadFileToCloudinary(video, "2nd_Nov_2025");
        console.log(formate);
        console.log(responce);

        // db me entry store karenge
        // let fileData = await File.create({
        //     name,
        //     tags,
        //     email,
        //     imageUrl: responce.secure_url
        // })

        return res.status(200).json({
            success: true,
            message: `Video uploded successfully`,
            imageurl: responce.secure_url,
        })


    }
    catch (err) {
        return res.status(400).json({
            success: false,
            message: `Something went wrong while uploding video`,
            error: err
        })
    }
}

exports.imageReducerUpload = async (req, res) => {
    try {
        let { name, email, tag } = req.body;
        if(!all_check(name,email,tag,res))return;
        console.log("hi there");

        let file = req.files.large_image;
        let formate=file.name.split('.')[1];
        let supported_types = ['jpeg', 'jpg', 'png'];

        if(!file_formate_supported(formate,supported_types))
        {
            return res.status(201).json({
                success: false,
                message: `Image file formate not supported`,
            })
        }

        // ab image ko reduce karenge...

        let responce = await uploadFileToCloudinary(file,"2nd_Nov_2025", 30 ) // <-- ye jo extra value diya hua h... 
                                                                              // <-- jitna jayada value utna km compresstion                                             

        console.log(responce);




        // db me entry store karenge
        // let fileData = await File.create({
        //     name,
        //     tags,
        //     email,
        //     imageUrl: responce.secure_url
        // })


        return res.status(200).json({
            success: true,
            message: `Image reduced and uploded successfully`,
            imageurl: responce.secure_url,
        })


    }
    catch (err) {
        return res.status(201).json({
            success: false,
            message: `Error while reducing the size of image`,
            error: err,
        })
    }
}