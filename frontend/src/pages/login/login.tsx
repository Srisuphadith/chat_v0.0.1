// import { CircleDollar } from "@gravity-ui/icons";
import { Card, Button, toast } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import { Input, Label, Link } from "@heroui/react";
import "./login.css"
import { useEffect, useState } from "react";
import { useUserContext } from "../../context/userContext";
const API_URL = import.meta.env.VITE_API_URL;
const Login = () => {
    const { getAuth,isLogin } = useUserContext();
    const [username, SetUsername] = useState<string>("");
    const [password, SetPassword] = useState<string>("");
    const navigate = useNavigate();
    const handleLogin = async () => {
        if(username == "" || password == ""){
            toast.warning("username or password is empty")
        }
        try {
            const res = await fetch(`${API_URL}/auth/login`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            })
            const data = await res.json()
            if (res.ok && data.id) {
                await getAuth()
                navigate('/chat')
            } else {
                console.log(data.detail)
                toast.danger('login failed')
            }

        } catch (err) {
            console.error(err);
        }

    }
    useEffect(()=>{
        if(isLogin){
            navigate('/chat')
        }
    },[isLogin])
    return (
        <div className="parent_container">
            <Card className="w-[100%] bg-mist-200">
                <Card.Header>
                    <h1 style={{ color: "black" }}>Login</h1>
                </Card.Header>
                <Card.Footer>
                    <div className="button_container">


                        <div className="flex w-[100%] flex-col gap-4">
                            <div className="flex flex-col gap-1 items-start">
                                <Label htmlFor="input-type-username">Username</Label>
                                <Input className="w-[100%]" id="input-type-username" placeholder="username" type="text"
                                    onChange={(e) => { SetUsername(e.currentTarget.value) }} />
                            </div>
                            <div className="flex flex-col gap-1 items-start">
                                <Label htmlFor="input-type-password">Password</Label>
                                <Input className="w-[100%]" id="input-type-password" placeholder="••••••••" type="password"
                                    onChange={(e) => { SetPassword(e.currentTarget.value) }} />
                            </div>
                            <Link >Forgot password<Link.Icon /></Link>
                            <Link onClick={() => { navigate('/register') }}>Register<Link.Icon /></Link>
                            <Button className="w-[100%]" onClick={() => {
                                console.log(username)
                                console.log(password)
                                handleLogin()
                            }}>Login</Button>

                        </div>

                    </div>
                </Card.Footer>
            </Card>
        </div>
    )
}
export default Login