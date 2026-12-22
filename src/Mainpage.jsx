
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

const Home = lazy(() => import("./Home"));
const About = lazy(() => import("./About"));
const Reactmemo = lazy(() => import("./Reactmemo"));

export default function Mainpage() {
    return (
        <BrowserRouter>

            <div className="d-flex flex-column min-vh-100">

                <nav className="navbar navbar-dark bg-dark px-4 py-3">
                    <span className="navbar-brand fw-bold fs-4">
                        Student Portal
                    </span>

                    <div className="navbar-nav flex-row gap-4">
                        <NavLink to="/" end className="nav-link">
                            Home
                        </NavLink>

                        <NavLink to="/about" className="nav-link">
                            About
                        </NavLink>

                        <NavLink to="/counter" className="nav-link">
                            Counter
                        </NavLink>
                    </div>
                </nav>

                <main className="flex-grow-1">

                    <Suspense fallback={
                        <h3 className="text-center mt-5">Loading...</h3>
                    }>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/counter" element={<Reactmemo />} />
                        </Routes>
                    </Suspense>

                </main>

                <footer className="bg-dark text-white text-center p-3 mt-auto">
                    Student Portal © 2026
                </footer>

            </div>

        </BrowserRouter>
    );
}

