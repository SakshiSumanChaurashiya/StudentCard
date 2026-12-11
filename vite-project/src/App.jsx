import React, { useState } from "react"; 
import "./App.css";
function StudentCard(props){
    const [showDetails, setShowDetails] = useState(false);
    return(
        <div className="card">
            <h1>Student card profile</h1>
            <img src="https://images.unsplash.com/photo-1548142835-4ff0a7102317?w=400"
            alt="Girl Profile"
            style={{ width: "150px", borderRadius: "50%" }}
            />
            <p>Name: {props.name}</p>
            <p>Email: {props.email}</p>
            <p>Course: {props.course}</p>
            <p>Skills: {props.skills}</p>

            <button onClick={() => setShowDetails(!showDetails)}>
                {showDetails ? "Hide Skills" : "Show Skills"}
            </button>

            {showDetails && (
                <div>
                    <h2>My Skills</h2>
                    <p>HTML, CSS, JS, REACT</p>
                </div>
            )}
        </div>
    )
}

function App(){
    return(
        <div>
            <StudentCard
            name="Sakshi Suman"
            email="sakshispj00@gmail.com"
            course="BCA"
            skills="HTML, CSS, Java Script, React"/>
        </div>
    )
};
export default App;






    



