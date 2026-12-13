const pdfParse = require("pdf-parse");
const fs = require("fs");


const matchSkills = require("../utils/matchSkills");
const calculateATS = require("../utils/atsScore");

const careerEngine = require("../services/careerEngine");



const uploadResume = async(req,res)=>{


try{


if(!req.file){

return res.status(400).json({

success:false,

message:"No file uploaded"

});

}




const buffer = fs.readFileSync(req.file.path);


const pdfData = await pdfParse(buffer);


const resumeText = pdfData.text || "";



const skills = matchSkills(resumeText);



const ats = calculateATS(resumeText);




const career = careerEngine({

education:"btech",

department:"information technology",

skills,

atsScore:ats.atsScore

});





fs.unlink(
req.file.path,
()=>{}
);




res.json({


success:true,


message:"Resume analyzed successfully",



atsScore:ats.atsScore,


skills,



companies:
career.companies,



governmentJobs:
career.governmentJobs,



exams:
career.exams,



courses:
career.courses,



scholarships:
career.scholarships,



roadmap:
career.roadmap



});



}

catch(error){


console.log(error);


res.status(500).json({

success:false,

message:error.message

});


}


};



module.exports={

uploadResume

};