// import { CircleDollar } from "@gravity-ui/icons";
import { Card, Button } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import { Input, Label,Link } from "@heroui/react";
import "./login.css"
const Login = () => {
    const navigate = useNavigate();
    return (
        <div className="parent_container">
            <Card className="w-[100%] bg-mist-200">
                <Card.Header>
                <h1 style={{color:"black"}}>Login</h1>
                </Card.Header>
                <Card.Footer>
                    <div className="button_container">


                        <div className="flex w-[100%] flex-col gap-4">
                            <div className="flex flex-col gap-1 items-start">
                                <Label htmlFor="input-type-username">Username</Label>
                                <Input className="w-[100%]" id="input-type-username" placeholder="username" type="text" />
                            </div>
                            <div className="flex flex-col gap-1 items-start">
                                <Label htmlFor="input-type-password">Password</Label>
                                <Input className="w-[100%]" id="input-type-password" placeholder="••••••••" type="password" />
                            </div>
                            <Link >Forgot password<Link.Icon /></Link>
                            <Link onClick={()=>{navigate('/register')}}>Register<Link.Icon /></Link>
                            <Button className="w-[100%]">Login</Button>

                        </div>
                        
                    </div>
                </Card.Footer>
            </Card>
        </div>
    )
}
export default Login