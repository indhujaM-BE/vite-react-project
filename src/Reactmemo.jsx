import{useState}from "react";
import Reactmemo1 from "./Reactmemo1";
export default function Reactmemo(){
    const[count,setCount]=useState(0);
    return(
        <div>
            <p>Count:{count}</p>
            <button onClick={()=>setCount(count+1)}>Add Count</button>
            <Reactmemo1 name="Indhuja"/>
        </div>
    );
}