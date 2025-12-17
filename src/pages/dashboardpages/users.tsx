import { message } from "antd"
import axios from "axios"
import { BABox, BAButton, BAGrid, BAPera, BAScreenHeader } from "basuite"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"

export default function Users() {
    const [listData, setListData] = useState<any>([])
    const [loader, setLoader] = useState(false)

    const navigate = useNavigate()

    const getData = async () => {
        console.log("User")
        setLoader(true)
        try {
            let res = await axios.get("https://jsonplaceholder.typicode.com/users")
            setListData([...res.data])
        } catch (error: any) {
            console.log(error)
            message.error(error.message)
        } finally {
            setLoader(false)
        }
    }

    const addEdit = (id?: any) => {
        navigate(`/dashboard/userform/${id ? id : ""}`)
    }

    useEffect(() => {
        getData()
    }, [])

    return <>
        <BABox className="p-2">
            <BAScreenHeader title={"Users"} headerOptions={[
                {
                    displayField: () => <BAButton onClick={()=>{
                        addEdit()
                    }} label="Add" />
                }
            ]} />
            <BAGrid
                datasourse={listData}
                cols={[
                    {
                        key: "name",
                        label: "Person Name"
                    },
                    {
                        key: "username",
                        label: "User Name"
                    },
                    {
                        key: "email",
                        label: "Email"
                    },
                    {
                        key: "phone",
                        label: "Contact"
                    },
                    {
                        key: "",
                        label: "",
                        displayField: (row) => {
                            return <BAButton onClick={() => {
                                console.log(row)
                                addEdit(row.id)
                            }} label="Edit" />
                        }
                    },
                ]} />
        </BABox>

    </>
}