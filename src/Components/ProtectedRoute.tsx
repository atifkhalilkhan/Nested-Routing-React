import { useEffect } from "react"
import { useNavigate } from "react-router"

export default function ProtectedRoute({Page}:any){
    const token = "" //login token
    const navigate = useNavigate()

    useEffect(()=>{
        if(!token){
            navigate("/login")
        }
    },[])

    return <Page/>    
}