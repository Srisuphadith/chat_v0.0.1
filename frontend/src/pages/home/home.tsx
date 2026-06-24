// import { CircleDollar } from "@gravity-ui/icons";
import { Card, Button } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import "./home.css"
const Home = () => {
    const navigate = useNavigate();
    return (
        <div className="parent_container">
            <Card className="w-[100%]">
                <Card.Header>
                    <Card.Title>Welcome to Chat V0.0.1</Card.Title>
                    <Card.Description>
                        prototype chat platform
                    </Card.Description>
                </Card.Header>
                <Card.Footer>
                    <div className="button_container">
                        <Button className="w-[100%]" onClick={() => { navigate('/login') }}>Login</Button>
                        <Button className="w-[100%]" onClick={() => { navigate('/register') }}>Register</Button>
                    </div>
                </Card.Footer>
            </Card>
        </div>
    )
}
export default Home