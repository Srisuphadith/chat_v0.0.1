// import { CircleDollar } from "@gravity-ui/icons";
import { Card, Button } from "@heroui/react";
import { useNavigate } from "react-router-dom";
const Home = () => {
    const navigate = useNavigate();
    return (
        <div style={{
            width: "100%",
            height: "100vh", padding: "20px", display: "flex", alignItems: "center", justifyContent: "center"
        }}>
            <Card className="w-[100%]">
                <Card.Header>
                    <Card.Title>Welcome to Chat V0.0.1</Card.Title>
                    <Card.Description>
                        prototype chat platform
                    </Card.Description>
                </Card.Header>
                <Card.Footer>
                    <div style={{ display: "flex", flexWrap: "wrap", width: "100%", height: "100%", gap: "20px", alignContent: "flex-end" }}>
                        <Button className="w-[100%]" onClick={() => { navigate('/login') }}>Login</Button>
                        <Button className="w-[100%]" onClick={() => { navigate('/register') }}>Register</Button>
                    </div>
                </Card.Footer>
            </Card>
        </div>
    )
}
export default Home