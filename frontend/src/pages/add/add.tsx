import { Button, Card, Input, Label, toast } from "@heroui/react";
import NavBar from "../../conponents/nav";
import "./add.css"
import "../../globalCss/page.css"
import { useNavigate, Navigate } from "react-router-dom";
import { useUserContext } from "../../context/userContext";
import { useEffect, useState } from "react";
const API_URL = import.meta.env.VITE_API_URL;

const Add = () => {

    const { isLogin, loading } = useUserContext();
    const [userInput, setUserInput] = useState<string>();
    if (loading) {
        return <div>Loading...</div>;
    }
    if (!isLogin) {
        return <Navigate to="/login" replace />;
    }


    const addUser = async () => {
        try {
            const res = await fetch(`${API_URL}/relation/add?add_username=${userInput}`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                }
            })
            const data = await res.json()
            if (res.ok) {
                console.log(data)
                toast.success("add friend success")
            } else {
                console.log(data.detail)
                toast.danger("user not found")
            }
        } catch (err) {
            console.log(err)
        }
    }
    return (
        <div className="outer_container bg-mist-300">

            <div className="content_container bg-blue-100">
                <div className="chat_head bg-blue-500"><h1>Add friend</h1></div>
                <div className="flex flex-col gap-1 items-start w-[100%]">
                    <Label htmlFor="input-type-username">Add friend</Label>
                    <Input className="w-[100%]" id="input-type-username" placeholder="type username" type="text"
                        onChange={(e) => { setUserInput(e.currentTarget.value) }} />
                </div>
                <Button className="w-[100%]" onClick={() => { addUser() }}>Add friend</Button>

            </div>
            <NavBar />
        </div>
    )
}
export default Add
