import { Card, Input, Label, Separator } from "@heroui/react";
import NavBar from "../../conponents/nav";
import "./add.css"
import "../../globalCss/page.css"
import { useNavigate, Navigate } from "react-router-dom";
import { useUserContext } from "../../context/userContext";
import { useEffect } from "react";

const Add = () => {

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
                <div className="chat_head bg-blue-500"><h1>Add friend</h1></div>
                <div className="flex flex-col gap-1 items-start w-[100%]">
                    <Label htmlFor="input-type-username">Add friend</Label>
                    <Input className="w-[100%]" id="input-type-username" placeholder="type username" type="text" />
                </div>
                <Separator className="my-4 " />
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
export default Add
