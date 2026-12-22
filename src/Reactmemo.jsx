
import { useState } from "react";
import Reactmemo1 from "./Reactmemo1";

export default function Reactmemo() {

    const [count, setCount] = useState(0);

    return (
        <div className="container py-5">

            <div className="card shadow p-4 text-center mx-auto"
                style={{ maxWidth: "450px" }}>

                <h2 className="text-primary mb-4">
                    Counter
                </h2>

                <h1 className="display-1 my-3">
                    {count}
                </h1>

                <button
                    className="btn btn-primary mb-2"
                    onClick={() => setCount(count + 1)}
                >
                    Add Count
                </button>

                <button
                    className="btn btn-danger"
                    onClick={() => setCount(0)}
                >
                    Reset
                </button>

                <hr />

                <Reactmemo1 name="Indhuja" />

            </div>

        </div>
    );
}


