
import { memo } from "react";

function Reactmemo1({ name }) {

    console.log("Child Rendered");

    return (
        <div className="alert alert-success mb-0">
            <h5>Welcome, {name}!</h5>
            <p className="mb-0">Child Component</p>
        </div>
    );
}

export default memo(Reactmemo1);
