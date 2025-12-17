import axios from "axios";
import { BABox, BAFormElement, type formElement } from "basuite";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

export default function UserForm() {
    const [model, setModel] = useState({})
    const {id} = useParams()

    const elems: formElement[] = [
        {
            key: "email",
            label: "Email",
            elementType: "input",
            col: 4
        },
        {
            key: "name",
            label: "Name",
            elementType: "input",
            col: 4
        },
        {
            key: "phone",
            label: "Contact",
            elementType: "input",
            mask: "####-#######",
            inputType: "maskinput",
            col: 4
        },
        {
            key: "username",
            label: "User Name",
            elementType: "input",
            col: 4
        },
    ]

    const getDataById = async ()=>{
        if(id){
            let res = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
            console.log(res.data)
            setModel({...res.data})
        }
    }

    useEffect(()=>{
        getDataById()
    },[])
    return <>
        <BABox>
            <BAFormElement
                model={model}
                setModel={setModel}
                formElement={elems}
            />
        </BABox>
    </>
}