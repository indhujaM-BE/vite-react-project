import {BrowserRouter,Routes,Route}from "react-router-dom";
import Home from "./Page/Home";
import About from "./Page/About";
export default function Mainpage(){
    return(
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="*" element={<h1>Page Not Found</h1>}/>
        </Routes>
        </BrowserRouter>
    );
}