const companies = require("../data/companies");
const governmentJobs = require("../data/governmentjobs");
const exams = require("../data/exams");
const courses = require("../data/courses");
const scholarships = require("../data/scholarships");


function calculateMatch(requiredSkills = [], studentSkills = []) {

  if (!requiredSkills.length) {
    return 100;
  }


  const matched = requiredSkills.filter(skill =>
    studentSkills.includes(skill.toLowerCase())
  );


  return Math.round(
    (matched.length / requiredSkills.length) * 100
  );

}




function careerEngine(data){


let {

education="btech",

department="information technology",

skills=[],

atsScore=0,

cgpa=0,

experience=0


}=data;



education = education.toLowerCase();

department = department.toLowerCase();


skills = skills.map(skill =>
  skill.toLowerCase()
);




// =====================
// Companies
// =====================


const eligibleCompanies = companies

.map(company=>{


const matchedSkills =

(company.requiredSkills || [])

.filter(skill=>

skills.includes(
skill.toLowerCase()
)

);



const missingSkills =

(company.requiredSkills || [])

.filter(skill=>

!skills.includes(
skill.toLowerCase()
)

);



const matchScore = calculateMatch(

company.requiredSkills || [],

skills

);



return {


...company,

matchScore,

matchedSkills,

missingSkills


};


})

.sort(

(a,b)=>

b.matchScore - a.matchScore

);







// =====================
// Government Jobs
// =====================


const eligibleGovernmentJobs =

governmentJobs.filter(job=>{


return (

!job.education ||

job.education.includes(education) ||

job.education.includes("graduation")

);


});








// =====================
// Exams
// =====================


const eligibleExams =

exams.filter(exam=>{


return (

!exam.education ||

exam.education.includes(education) ||

exam.education.includes("graduation")

);


});








// =====================
// Courses
// =====================


const recommendedCourses = courses;







// =====================
// Scholarships
// =====================


const eligibleScholarships = scholarships;








// =====================
// Roadmap
// =====================


const roadmap = [

{

month:1,

title:"Skill Improvement",

tasks:[

"Learn missing skills",

"Practice coding",

"Improve communication"

]

},



{

month:2,

title:"Project Building",

tasks:[

"Build real world projects",

"Upload GitHub",

"Create portfolio"

]

},



{

month:3,

title:"Placement Preparation",

tasks:[

"DSA Practice",

"Aptitude",

"Mock Interviews"

]

}


];







return {


profile:{


education,

department,

cgpa,

experience,

atsScore,

totalSkills:skills.length


},



companies:eligibleCompanies,


governmentJobs:eligibleGovernmentJobs,


exams:eligibleExams,


courses:recommendedCourses,


scholarships:eligibleScholarships,


roadmap


};


}



module.exports = careerEngine;