import {useState,useMemo}from"react";
function squareAreaCalc(square){
    console.log("Running...");
    for(let i=1;i<1000000;i++){}
    return square*square;
}
    export default function Memo(){
    const[count,setCount]=useState(0);
    const[square,setSquare]=useState(5);
    const squareAreaResult=useMemo(()=>{
        return squareAreaCalc(square);
    },[square]);
    
    return(
        <div>
            <input type="number"
            className="form-control mb-3"
            value={square}
            onChange={(e)=>setSquare(Number(e.target.value))}
            />
            <p>Square Area:{squareAreaResult}</p>
            <p>Count:{count}</p>
            <button className="btn btn-primary" onClick={()=>setCount(count+1)}>Click</button>
        </div>
    );
}