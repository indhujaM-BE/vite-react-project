import{useState}from"react";
import{UserContext} from"./UserContext";
import Navbar from "./Navbar";
import StudentCard from "./StudentCard";
export default function App(){
    const[student,setStudent]=useState("Indhuja");
    return(
        <UserContext.Provider value={{student,setStudent}}>
            <Navbar/>
            <div className="container mt-5">
                <StudentCard/>
            </div>
        </UserContext.Provider>
    );
}