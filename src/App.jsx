import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import CursorDot from "./components/CursorDot/CursorDot";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";

import "./App.css";

function App() {
    return (
        <>
            <Navbar />
            <CursorDot />

            <main className="page-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                </Routes>
            </main>
        </>
    );
}

export default App;