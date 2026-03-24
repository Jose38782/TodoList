import { BrowserRouter, Route, Routes } from "react-router-dom";
import {About, Home, Search,Task } from "../pages";

export default function AppRouter(){
    return(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/search" element={<Search/>}/>
            <Route path="/task/:id" element={<Task/>}/>
        </Routes>
    </BrowserRouter>
    );
}