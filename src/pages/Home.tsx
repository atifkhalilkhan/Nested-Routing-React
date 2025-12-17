import { Link, useNavigate } from "react-router"

export default function Home(){
    const navigate = useNavigate()
    return <>
    <h1>Home</h1>
    <Link to={"/dashboard"} >abc</Link>
    <button onClick={(id)=>{
        navigate(`/dashboard/${id}`)
    }}>ddd</button>
    </>
}