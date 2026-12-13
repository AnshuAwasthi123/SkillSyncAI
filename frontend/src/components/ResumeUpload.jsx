import React, {useState} from "react";
import axios from "axios";

import ATSCard from "./ATSCard";
import SkillCard from "./SkillCard";


function ResumeUpload(){


const [file,setFile]=useState(null);

const [result,setResult]=useState(null);

const [loading,setLoading]=useState(false);





const uploadResume = async()=>{


if(!file){

alert("Please select PDF");

return;

}



const formData = new FormData();

formData.append(
"resume",
file
);





try{


setLoading(true);



const response = await axios.post(

"http://localhost:5000/api/upload",

formData,

{

headers:{

"Content-Type":
"multipart/form-data"

}

}

);



setResult(response.data);



}

catch(error){

console.log(error);

alert("Upload Failed");


}

finally{

setLoading(false);

}


};







return(


<div className="resume-container">


<h2>
SkillSyncAI Resume Analyzer
</h2>



<input

type="file"

accept=".pdf"

onChange={
(e)=>setFile(e.target.files[0])
}

/>



<br/><br/>



<button

className="upload-btn"

onClick={uploadResume}

>

{

loading

?

"Uploading..."

:

"Upload Resume"

}


</button>





{

result &&

<div>



<ATSCard

score={result.atsScore}

/>



<SkillCard

skills={result.skills}

/>






<div className="card">


<h2>
Recommended Companies
</h2>



{

result.companies?.slice(0,10).map(company=>(


<div className="item-card" key={company.id}>


<h3>

{company.name}

</h3>


<p>

Role:

<br/>

{company.roles?.join(", ")}

</p>




<p>

Match Score:

<b>

 {company.matchScore}%

</b>

</p>





<p>

✅ Matched Skills:

<br/>

{

company.matchedSkills?.join(", ")

}

</p>





<p>

❌ Missing Skills:

<br/>

{

company.missingSkills?.join(", ")

}

</p>



</div>


))


}



</div>







<div className="card">


<h2>
Government Jobs
</h2>



{

result.governmentJobs?.map(job=>(


<div className="item-card"

key={job.id}

>


<h3>
{job.name}
</h3>


<p>

{job.posts?.join(", ")}

</p>


</div>


))


}


</div>








<div className="card">


<h2>
Exams
</h2>



{

result.exams?.map(exam=>(


<div className="item-card"

key={exam.id}

>


<h3>
{exam.name}
</h3>


<p>
{exam.purpose}
</p>


</div>


))


}



</div>








<div className="card">


<h2>
Courses
</h2>


{

result.courses?.map(course=>(


<div className="item-card"

key={course.id}

>


<h3>

{course.title}

</h3>


<p>

{course.platform}

</p>


</div>


))


}



</div>







<div className="card">


<h2>
Career Roadmap
</h2>



{

result.roadmap?.map((item,index)=>(


<div className="roadmap"

key={index}

>


<h3>

Month {item.month}: {item.title}

</h3>



<ul>

{

item.tasks.map((task,i)=>(


<li key={i}>

{task}

</li>


))

}

</ul>



</div>


))


}



</div>






</div>


}



</div>


);


}



export default ResumeUpload;