import {useContext}from"react";
import {UserContext}from"./UserContext";
export default function StudentCard(){
    const{student,setStudent}=useContext(UserContext);
    return(
        <div className="card shadow mx-auto"style={{maxWidth:"400px"}}>
            <div className="card-body text-center">
                <h3 className="card-title">Student Details</h3>
                <p className="card-text">Student Name:{student}</p>
                <button className="btn btn-primary"onClick={()=>setStudent("Madhuja")}>
                    Change Name
                </button>
            </div>
        </div>
    );
}