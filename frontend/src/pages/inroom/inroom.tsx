import { Button, Card, Input, Avatar } from "@heroui/react";
import NavBar from "../../conponents/nav";
import "./inroom.css"
import "../../globalCss/page.css"
import { useNavigate, Navigate, useLocation } from "react-router-dom";
import { useUserContext } from "../../context/userContext";
import { useEffect, useState, useRef } from "react";
const API_URL = import.meta.env.VITE_API_URL;
type messageType = {
    id: number,
    sender_id: number,
    content: string
}
const Inroom = () => {

    const fetchChat = async (room_id: number) => {
        try {
            const res = await fetch(`${API_URL}/chat/getchat?room_id=${room_id}`, {
                method: "GET",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                }
            })
            const data = await res.json()
            if (res.ok) {
                console.log(data)
                setMessageList(data)
            } else {
                console.log(data.detail)
            }
        } catch (err) {
            console.log(err)
        }
    }
    const sendMessage = async (room_id: number) => {
        try {
            const res = await fetch(`${API_URL}/chat/sendmessage`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    room_id: room_id,
                    content: userInput
                })
            })
            const data = await res.json()
            if (res.ok) {
                console.log(data)
                setIsToggle(!isToggle)
            } else {
                console.log(data.detail)
            }
        } catch (err) {
            console.log(err)
        }
    }
    const [isToggle, setIsToggle] = useState(false);
    const [userInput, setUserInput] = useState<string>("");
    const [messageList, setMessageList] = useState<messageType[]>([]);
    const { isLogin, loading, userData } = useUserContext();
    const location = useLocation();
    const roomId = location.state?.roomId;
    const chatRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (!roomId) return;
        fetchChat(roomId)
        let mounted = true;

        const poll = async () => {
            while (mounted) {
                await fetchChat(roomId);

                await new Promise(resolve =>
                    setTimeout(resolve, 3000)
                );
            }
        };

        poll();

        return () => {
            mounted = false;
        };
    }, [roomId, isToggle])

    useEffect(() => {
        if (chatRef.current) {
            chatRef.current.scrollTop = chatRef.current.scrollHeight;
        }
    }, [messageList])

    if (loading) {
        return <div>Loading...</div>;
    }
    if (!isLogin) {
        return <Navigate to="/login" replace />;
    }



    return (
        <div className="outer_container bg-mist-300">

            <div className="w-[100%] h-[100%] bg-blue-100">
                <div className="chat_head bg-blue-500"><h1>Room: {location.state.roomName}</h1></div>
                <div ref={chatRef} style={{ width: "100%", backgroundColor: "wheat", height: "85%", overflowY: "auto", paddingTop: "20px", display: "flex", flexWrap: "wrap", gap: "10px", alignContent: "start" }}>

                    {messageList.map((item) => {

                        if (item.sender_id === userData.id) {
                            return (
                                <div className="w-[100%]" key={item.id} style={{ display: "flex", justifyContent: "end", alignItems: "center", gap: "20px", paddingRight: "20px" }}>
                                    <Card className="w-[25%] shadow-xl" style={{ wordWrap: "break-word" }}>
                                        {item.content}
                                    </Card>
                                    <Avatar>
                                        <Avatar.Image
                                            alt="Blue"
                                            src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg"
                                        />
                                        <Avatar.Fallback>B</Avatar.Fallback>
                                    </Avatar>
                                </div>
                            )
                        } else {
                            return (
                                <div className="w-[100%]" key={item.id} style={{ display: "flex", alignItems: "center", gap: "20px", paddingLeft: "20px" }}>
                                    <Avatar>
                                        <Avatar.Image
                                            alt="Blue"
                                            src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg"
                                        />
                                        <Avatar.Fallback>B</Avatar.Fallback>
                                    </Avatar>
                                    <Card className="w-[25%] shadow-xl" style={{ wordWrap: "break-word" }}>
                                        {item.content}
                                    </Card>
                                </div>

                            )
                        }
                    })}

                </div>
                <div className="w-[100%] h-[5%] flex">
                    <Input className="w-[100%] h-[100%]" placeholder="Message"
                        onChange={(e) => { setUserInput(e.currentTarget.value) }} />
                    <Button className="h-[100%]"
                        onClick={() => { sendMessage(roomId) }}>Send</Button>
                </div>
            </div>
            <NavBar />
        </div>
    )
}
export default Inroom
