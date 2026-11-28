import { useState } from "react";

export default function PostUsers() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [result, setResult] = useState(null);

  const sendData = async () => {
    const response = await fetch(
      "https://dummyjson.com/users/add",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: firstName,
          lastName: lastName,
        }),
      }
    );

    const data = await response.json();

    setResult(data);
  };

  return (
    <div className="container mt-4">
      <h2>Add User</h2>

      <input
        className="form-control mb-3"
        placeholder="Enter First Name"
        onChange={(e) => setFirstName(e.target.value)}
      />

      <input
        className="form-control mb-3"
        placeholder="Enter Last Name"
        onChange={(e) => setLastName(e.target.value)}
      />

      <button
        className="btn btn-primary"
        onClick={sendData}
      >
        Submit
      </button>

      {result && (
        <div className="mt-3">
          <h4>Added User</h4>
          <p>First Name: {result.firstName}</p>
          <p>Last Name: {result.lastName}</p>
          <p>ID: {result.id}</p>
        </div>
      )}
    </div>
  );
}