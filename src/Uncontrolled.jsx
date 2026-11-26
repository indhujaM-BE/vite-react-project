import {useRef}from "react";
export default function UncontrolledForm(){
    const emailRef=useRef(null);
    function handleSubmit(e){
        e.preventDefault();
        alert(emailRef.current.value);
    }
    return(
        <div>
            <h2>Uncontrolled Form</h2>
            <form onSubmit={handleSubmit}>
                <input
                type="email"
                ref={emailRef}
                placeholder="enter email"
                required/>
                <br/>
                <button type="submit">Login</button>
            </form>
        </div>
    );
}