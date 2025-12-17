import { BrowserRouter, Route, Routes } from "react-router";
import Home from "../pages/Home";
import Dashboard from "../pages/Dashboard";

export default function AppRouter() {
    return <>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="dashboard/*" element={<Dashboard />} />
            </Routes>
        </BrowserRouter>
    </>
}