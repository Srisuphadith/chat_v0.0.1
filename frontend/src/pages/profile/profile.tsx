import { Button, Card } from "@heroui/react";
import NavBar from "../../conponents/nav";
import "./profile.css"
import "../../globalCss/page.css"
import { useNavigate, Navigate } from "react-router-dom";
import { useUserContext } from "../../context/userContext";
import { useEffect } from "react";

const Profile = () => {
    const { isLogin, loading } = useUserContext();
    if (loading) {
        return <div>Loading...</div>;
    }
    if (!isLogin) {
        return <Navigate to="/login" replace />;
    }
    return (
        <div className="outer_container bg-mist-300">
            <div className="content_container bg-blue-100">
                <div className="profile_head bg-blue-500"><h1>Profile</h1></div>
                <Card className="w-[100%] h-[60%]">
                    profile
                </Card>
                <Button variant="danger" className="logout-butt w-[100%] h-[10%]">Logout</Button>
            </div>
            <NavBar />
        </div>
    )
}
export default Profile
