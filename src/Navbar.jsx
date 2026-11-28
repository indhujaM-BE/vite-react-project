import{useContext} from "react";
import {UserContext} from "./UserContext";
export default function Navbar(){
    const{student}=useContext(UserContext);
    return(
        <nav className="navbar navbar-dark bg-dark px-4">
            <span className="navbar-brand">
                Student Portal
            </span>
            <span className="text-white">
                Welcome,{student}
            </span>
        </nav>
    );
}