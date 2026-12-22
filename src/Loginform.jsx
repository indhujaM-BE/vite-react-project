
import { useState } from "react";

export default function LoginForm() {
    const [email, setEmail] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        alert("Login Successful: " + email);
    }

    return (
        <div className="container mt-5">
            <div className="card shadow p-4 mx-auto" style={{ maxWidth: "400px" }}>
                <h2 className="text-center mb-4">Login Form</h2>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter email"
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary w-100">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}
