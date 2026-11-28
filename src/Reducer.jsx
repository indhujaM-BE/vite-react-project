import { useReducer} from "react";
const initialState=0;
function reducer(state,action){
  switch(action.type){
    case"increment":
    return state+1;
    case"decrement":
    return state-1;
    case "reset":
    return initialState;
    default:
        return state;
  }
}
export  default function Reducer(){
    const[count,dispatch]=useReducer(
        reducer,
        initialState
    );
    return(
        <div className="container mt-5">
            <h2>Count:{count}</h2>
            <button className="btn btn-success me-2"
            onClick={()=>dispatch({type:"increment"})}>Increment</button>
            <button className="btn btn-danger me-2"
            onClick={()=>dispatch({type:"decrement"})}>decrement</button>
            <button className="btn btn-secondary me-2"
            onClick={()=>dispatch({type:"reset"})}>Reset</button>
        </div>
    );
}