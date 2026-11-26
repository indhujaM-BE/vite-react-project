import {useState} from "react";
export default function LoginForm(){
    const[email,setEmail]=useState("");
    function handleSubmit(e){
        e.preventDefault();
        alert(email);
    }
    return(
        <div>
            <h2>Login Form</h2>
        
        <form onSubmit={handleSubmit}>
            <input
            type="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            placeholder="Enter email"
            required
            />
            <br/>
            <button type="submit">Login</button>
        </form>
        </div>
    );
}