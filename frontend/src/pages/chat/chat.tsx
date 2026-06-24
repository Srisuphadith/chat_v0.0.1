import { Card } from "@heroui/react";
import NavBar from "../../conponents/nav";
import "./chat.css"
import "../../globalCss/page.css"
import { useUserContext } from "../../context/userContext";
import { useNavigate, Navigate } from "react-router-dom";
import { useEffect } from "react";

const Chat = () => {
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
                <div className="chat_head bg-blue-500"><h1>Chat</h1></div>
                <Card className="w-[100%] h-[110px]">
                    <Card.Header>
                        <Card.Title>Become an Acme Creator!</Card.Title>
                        <Card.Description>
                            Visit the Acme Creator Hub to sign up today and start earning credits from your fans and
                            followers.
                        </Card.Description>
                    </Card.Header>
                </Card>
                <Card className="w-[100%] h-[110px]">
                    <Card.Header>
                        <Card.Title>Become an Acme Creator!</Card.Title>
                        <Card.Description>
                            Visit the Acme Creator Hub to sign up today and start earning credits from your fans and
                            followers.
                        </Card.Description>
                    </Card.Header>
                </Card>
                <Card className="w-[100%] h-[110px]">
                    <Card.Header>
                        <Card.Title>Become an Acme Creator!</Card.Title>
                        <Card.Description>
                            Visit the Acme Creator Hub to sign up today and start earning credits from your fans and
                            followers.
                        </Card.Description>
                    </Card.Header>
                </Card>
                <Card className="w-[100%] h-[110px]">
                    <Card.Header>
                        <Card.Title>Become an Acme Creator!</Card.Title>
                        <Card.Description>
                            Visit the Acme Creator Hub to sign up today and start earning credits from your fans and
                            followers.
                        </Card.Description>
                    </Card.Header>
                </Card>
                <Card className="w-[100%] h-[110px]">
                    <Card.Header>
                        <Card.Title>Become an Acme Creator!</Card.Title>
                        <Card.Description>
                            Visit the Acme Creator Hub to sign up today and start earning credits from your fans and
                            followers.
                        </Card.Description>
                    </Card.Header>
                </Card>
                <Card className="w-[100%] h-[110px]">
                    <Card.Header>
                        <Card.Title>Become an Acme Creator!</Card.Title>
                        <Card.Description>
                            Visit the Acme Creator Hub to sign up today and start earning credits from your fans and
                            followers.
                        </Card.Description>
                    </Card.Header>
                </Card>
                <Card className="w-[100%] h-[110px]">
                    <Card.Header>
                        <Card.Title>Become an Acme Creator!</Card.Title>
                        <Card.Description>
                            Visit the Acme Creator Hub to sign up today and start earning credits from your fans and
                            followers.
                        </Card.Description>
                    </Card.Header>
                </Card>
                <Card className="w-[100%] h-[110px]">
                    <Card.Header>
                        <Card.Title>Become an Acme Creator!</Card.Title>
                        <Card.Description>
                            Visit the Acme Creator Hub to sign up today and start earning credits from your fans and
                            followers.
                        </Card.Description>
                    </Card.Header>
                </Card>

            </div>
            <NavBar />
        </div>
    )
}
export default Chat