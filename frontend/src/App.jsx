import React from "react";
import Navbar from "./components/Navbar";
import ResumeUpload from "./components/ResumeUpload";

function App(){

  return(

    <div>

      <Navbar />

      <main className="dashboard">

        <section className="hero">

          <h1>
            AI Career Assistant
          </h1>

          <p>
            Upload your resume and get personalized
            career recommendations.
          </p>

        </section>


        <section className="upload-box">

          <ResumeUpload />

        </section>


      </main>


    </div>

  );

}


export default App;