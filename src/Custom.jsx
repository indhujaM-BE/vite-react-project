import useCounter from"./UseCounter";
export default function Custom(){
    const{
        count,
        increment,
        decrement,
        reset
    }=useCounter();
    return(
        <div className="container mt-5">
            <h2>Count:{count}</h2>
            <button className="btn btn-success me-2"
            onClick={increment}>Increment</button>
            <button className="btn btn-danger me-2"
            onClick={decrement}>Decrement</button>
            <button className="btn btn-secondary me-2"
            onClick={reset}>reset</button>
        </div>
    );
}