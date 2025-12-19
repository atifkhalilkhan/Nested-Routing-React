import { BrowserRouter, Route, Routes } from "react-router";
import Home from "../pages/Home";
import Dashboard from "../pages/Dashboard";
import Login from "../pages/login";
import ProtectedRoute from "../Components/ProtectedRoute";

export default function AppRouter() {
    return <>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="dashboard/*" element={<ProtectedRoute Page={Dashboard} />} />
                <Route path="login" element={<Login />} />
            </Routes>
        </BrowserRouter>
    </>
}