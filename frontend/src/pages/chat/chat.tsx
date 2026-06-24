import { Card } from "@heroui/react";
import NavBar from "../../conponents/nav";
import "./chat.css"
import "../../globalCss/page.css"
import { useUserContext } from "../../context/userContext";
import { useNavigate, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
type roomType = {
    id: number,
    name: string
}
const API_URL = import.meta.env.VITE_API_URL;

const Chat = () => {


    const fetchRoom = async () => {
        try {
            const res = await fetch(`${API_URL}/chat/getroom`,
                {
                    method: "GET",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
            )
            const data = await res.json()
            if (res.ok) {
                // console.log(data)
                setRoomList(data)
            } else {
                console.log(data.detail)
            }

        } catch (err) {
            console.log(err)
        }
    }
    useEffect(() => {
        fetchRoom()
    }, [])
    const navigate = useNavigate();
    const { isLogin, loading } = useUserContext();
    const [roomList, setRoomList] = useState<roomType[]>([]);
    if (loading) {
        return <div>Loading...</div>;
    }
    if (!isLogin) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="outer_container bg-mist-300">
            <div className="content_container bg-blue-100">
                <div className="chat_head bg-blue-500"><h1>Chat</h1></div>
                {roomList.map((item) => (
                    <Card className="w-[100%] h-[110px] hover:shadow-xl" key={item.id}
                        onClick={() => {
                            navigate('/inroom', {
                                state: {
                                    roomId: item.id,
                                    roomName: item.name
                                }
                            })
                        }}>
                        <Card.Header style={{ alignItems: "start" }}>
                            <Card.Title>Room {item.name}</Card.Title>
                            <Card.Description>
                                Last message: ...........
                            </Card.Description>
                        </Card.Header>
                    </Card>
                ))}


            </div>
            <NavBar />
        </div>
    )
}
export default Chat