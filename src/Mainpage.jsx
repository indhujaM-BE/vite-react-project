import {lazy,Suspense}from "react";
import {BrowserRouter,Routes,Route,Link}from "react-router-dom";
const Home=lazy(()=>import("./Home"));
const About=lazy(()=>import("./About"));
export default function Mainpage(){
    return(
        <BrowserRouter>
        <nav>
            <Link to="/">Home</Link>|{" "}
            <Link to="/about">About</Link>
        </nav>
        <Suspense fallback={<h2>loading Page..</h2>}>
        <Routes>
            <Route path="/"element={<Home/>}/>
            <Route path="/about"element={<About/>}/>
        </Routes>
        </Suspense>
        </BrowserRouter>
    );
}