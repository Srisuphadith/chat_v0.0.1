
import { Separator } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import "../globalCss/page.css"
import { useUserContext } from "../context/userContext";
const API_URL = import.meta.env.VITE_API_URL;
const NavBar = () => {
    const { getAuth } = useUserContext();
    const navigate = useNavigate();


    const handleLogout = async () => {
        try {
            const res = await fetch(`${API_URL}/auth/logout`,
                {
                    method: "DELETE",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
            )
            const data = await res.json()
            if (res.ok){
                await getAuth()
                navigate('/login')
            }else{
                console.log(data.detail)
            }

        } catch (err) {
            console.log(err)
        }
    }
    return (
        <div className="nav_bar">
            <div className="nav_butt bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4" onClick={() => { navigate('/add') }}>add</div>
            <Separator orientation="vertical" />
            <div className="nav_butt bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4" onClick={() => { navigate('/chat') }}>chat</div>
            <Separator orientation="vertical" />
            <div className="nav_butt bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4" onClick={() => { navigate('/profile') }}>profile</div>
            <Separator orientation="vertical" />
            <div className="logout-desk nav_butt bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4"
                onClick={() => { handleLogout() }}>Logout</div>
        </div>
    )
}
export default NavBar