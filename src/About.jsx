
export default function About() {
    return (
        <div className="container py-5">

            <div className="card shadow-sm p-4">

                <h2 className="text-primary text-center mb-3">
                    About Us
                </h2>

                <p className="text-center mb-4">
                    Student Portal is a platform for learning
                    and exploring modern web technologies.
                </p>

                <hr />

                <h4 className="fw-bold">Our Mission</h4>

                <p>
                    To improve technical knowledge through
                    practical learning and projects.
                </p>

                <h4 className="fw-bold mt-2">Technologies</h4>

                <div className="d-flex flex-wrap gap-2">

                    <span className="badge bg-primary p-2">HTML</span>

                    <span className="badge bg-success p-2">CSS</span>

                    <span className="badge bg-warning text-dark p-2">
                        JavaScript
                    </span>

                    <span className="badge bg-info text-dark p-2">
                        React JS
                    </span>

                    <span className="badge bg-dark p-2">
                        Bootstrap
                    </span>

                </div>

            </div>

        </div>
    );
}
