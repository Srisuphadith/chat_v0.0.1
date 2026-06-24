import { Button, Card, Input, Label, Separator } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import "./profile.css"
import "../../globalCss/page.css"
const Profile = () => {
    const navigate = useNavigate();

    return (
        <div className="outer_container bg-mist-300">
            <div className="content_container bg-blue-100">
                <div className="profile_head bg-blue-500"><h1>Profile</h1></div>
                <Card className="w-[100%] h-[60%]">
                    profile
                </Card>
                <Button variant="danger" className="logout-butt w-[100%] h-[10%]">Logout</Button>
            </div>
            <div className="nav_bar">
                <div className="nav_butt bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4" onClick={() => { navigate('/add') }}>add</div>
                <Separator orientation="vertical" />
                <div className="nav_butt bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4" onClick={() => { navigate('/chat') }}>chat</div>
                <Separator orientation="vertical" />
                <div className="nav_butt bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4" onClick={() => { navigate('/profile') }}>profile</div>
                <Separator orientation="vertical" />
                <div className="logout-desk nav_butt bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4">Logout</div>
            </div>
        </div>
    )
}
export default Profile
