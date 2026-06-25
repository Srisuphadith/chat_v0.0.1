import { Button, Card } from "@heroui/react";
import NavBar from "../../conponents/nav";
import "./profile.css"
import "../../globalCss/page.css"
import { useNavigate, Navigate } from "react-router-dom";
import { useUserContext } from "../../context/userContext";
import { useEffect } from "react";
const API_URL = import.meta.env.VITE_API_URL;

const Profile = () => {
    const navigate = useNavigate();
    const { isLogin, loading,getAuth,userData } = useUserContext();
    if (loading) {
        return <div>Loading...</div>;
    }
    if (!isLogin) {
        return <Navigate to="/login" replace />;
    }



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
            if (res.ok) {
                await getAuth()
                navigate('/login')
            } else {
                console.log(data.detail)
            }

        } catch (err) {
            console.log(err)
        }
    }


    return (
        <div className="outer_container bg-mist-300">
            <div className="content_container bg-blue-100">
                <div className="profile_head bg-blue-500"><h1>Profile</h1></div>
                <Card className="w-[100%] h-[60%]">
                    {userData?.username}
                </Card>
                <Button variant="danger" className="logout-butt w-[100%] h-[10%]"
                    onClick={() => { handleLogout() }}>Logout</Button>
            </div>
            <NavBar />
        </div>
    )
}
export default Profile
