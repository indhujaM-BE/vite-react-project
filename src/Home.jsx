
import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="container py-5">

            <div className="bg-primary text-white text-center p-5 rounded-3 shadow-sm">

                <h1 className="fw-bold">
                    Welcome to Student Portal
                </h1>

                <p className="lead mt-3">
                    Learn New Skills and Build Your Future
                </p>

                <Link to="/about" className="btn btn-light mt-2">
                    Explore More
                </Link>

            </div>

            <h2 className="text-center mt-5 mb-4">
                Our Features
            </h2>

            <div className="row g-4">

                <div className="col-md-4">
                    <div className="card shadow-sm text-center p-4 h-100">
                        <h2>📚</h2>
                        <h5 className="fw-bold">Learning</h5>
                        <p>
                            Explore new technologies and improve knowledge.
                        </p>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow-sm text-center p-4 h-100">
                        <h2>💻</h2>
                        <h5 className="fw-bold">Projects</h5>
                        <p>
                            Build practical projects using React.
                        </p>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow-sm text-center p-4 h-100">
                        <h2>🚀</h2>
                        <h5 className="fw-bold">Development</h5>
                        <p>
                            Improve coding and problem-solving skills.
                        </p>
                    </div>
                </div>

            </div>

        </div>
    );
}

