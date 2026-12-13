import React from "react";


function SkillCard({skills=[]}){


return(

<div className="card">


<h2>
Detected Skills
</h2>


<div className="skills">


{
skills.map((skill,index)=>(

<span key={index}>

{skill}

</span>

))

}


</div>


</div>

);


}


export default SkillCard;