import React from "react";

function ATSCard({score}){

return(

<div className="card ats-card">

<h2>
ATS Score
</h2>

<div className="score">

{score}%

</div>


<p>
Resume Strength
</p>


<strong>
{
score >= 80
?
"Excellent"
:
score >=60
?
"Good"
:
"Needs Improvement"
}

</strong>


</div>

);

}

export default ATSCard;