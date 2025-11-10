let express = require(`express`);
let app = express();

let router= express.Router();

// controllers se methods ko import krna
let {imageupload, videoUpload, imageReducerUpload, localFileUpload}= require(`../controllers/fileUpload`);

// post get put request banayenge

router.post('/localFileUpload',localFileUpload);
router.post('/imageupload',imageupload);
router.post('/videoUpload',videoUpload);
router.post('/imageReducerUpload',imageReducerUpload);



module.exports= router;
