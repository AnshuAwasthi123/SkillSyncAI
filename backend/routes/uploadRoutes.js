const express = require("express");
const router = express.Router();

const multer = require("multer");

const {
  uploadResume
} = require("../controllers/uploadController");


const storage = multer.diskStorage({

  destination:(req,file,cb)=>{
    cb(null,"uploads/");
  },


  filename:(req,file,cb)=>{

    cb(
      null,
      Date.now()+"-"+file.originalname
    );

  }

});


const upload = multer({

  storage:storage,

  fileFilter:(req,file,cb)=>{

    if(file.mimetype === "application/pdf"){

      cb(null,true);

    }
    else{

      cb(new Error("Only PDF allowed"));

    }

  }

});


router.post(
  "/",
  upload.single("resume"),
  uploadResume
);


module.exports = router;