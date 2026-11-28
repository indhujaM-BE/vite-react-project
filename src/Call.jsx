import {useState,useCallback}from "react";
export default function Call(){
    const[count,setCount]=useState(0);
    const showMessage=useCallback(()=>{
        console.log("Button Clicked");
    },[]);
    return(
        <div className="container mt-5">
            <h2>Count:{count}</h2>
            <button className="btn btn-primary me-2"
            onClick={()=>setCount(count+1)}>
                Increment
            </button>
            <button className="btn btn-cuccess"
            onClick={showMessage}>
                Show Message
            </button>
        </div>
    );
}