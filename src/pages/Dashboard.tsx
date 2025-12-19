import { BABox } from "basuite";
import { Route, Routes, useNavigate } from "react-router";
import Users from "./dashboardpages/users";
import Todos from "./dashboardpages/todos";
import UserForm from "./dashboardpages/userform";

export default function Dashboard(){
    const navigate = useNavigate()
    return <>
    <BABox className="grid grid-cols-12 h-screen">
        <BABox className="col-span-2 bg-gray-900 flex flex-col justify-between">
    <BABox></BABox>
    <BABox>
        <ul className="text-white">
            <li onClick={()=>{
                navigate("/dashboard/users")
            }} className="bg-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.1)] p-2 rounded m-1 cursor-pointer">Users</li>
            <li 
            onClick={()=>{
                navigate("/dashboard/todos")
            }}
            className="bg-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.1)] p-2 rounded m-1 cursor-pointer">Todos</li>
            <li className="bg-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.1)] p-2 rounded m-1 cursor-pointer">Post</li>
            <li className="bg-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.1)] p-2 rounded m-1 cursor-pointer">Comments</li>
        </ul>                                                               
    </BABox>
    <BABox></BABox>
        </BABox>
        <BABox className="col-span-10">
            <Routes>
                <Route path="users" element={<Users />} />
                <Route path="userform" element={<UserForm />} />
                <Route path="userform/:id" element={<UserForm />} />
                <Route path="todos" element={<Todos />} />
            </Routes>
        </BABox>
    </BABox>
    </>
}