// import { CircleDollar } from "@gravity-ui/icons";
import { Card, Button, Label, Input, Link, toast } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import { useUserContext } from "../../context/userContext";
import "./register.css"
import { useState } from "react";
const API_URL = import.meta.env.VITE_API_URL;
const Register = () => {
    const { getAuth } = useUserContext();
    const navigate = useNavigate();
    const [username, SetUsername] = useState<string>("");
    const [email, SetEmail] = useState<string>("");
    const [password, SetPassword] = useState<string>("");
    const [passwordVerify, SetPasswordVerify] = useState<string>("");

    const handleRegister = async () => {
        if (username === "" || email === "") {
            toast.warning("username or email empty")
            console.log("username empty")
            return
        }
        if (password !== passwordVerify) {
            toast.warning("password not verify")
            console.log("password not verify")
            return
        }
        try {
            const res = await fetch(`${API_URL}/auth/register`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password,
                    email: email
                })

            })
            const data = await res.json()
            if (res.ok) {
                await getAuth()
                console.log('login success')
                navigate('/chat')
            } else {
                toast.danger("can't register now")
                console.log(data.detail)
            }
        } catch (err) {
            console.log(err)
        }

    }
    return (
        <div className="parent_container">
            <Card className="w-[100%] bg-mist-200">
                <Card.Header>
                    <h1 style={{ color: "black" }}>Register</h1>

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
                                <Label htmlFor="input-type-username">Email</Label>
                                <Input className="w-[100%]" id="input-type-username" placeholder="email" type="text"
                                    onChange={(e) => { SetEmail(e.currentTarget.value) }} />
                            </div>
                            <div className="flex flex-col gap-1 items-start">
                                <Label htmlFor="input-type-password">Password</Label>
                                <Input className="w-[100%]" id="input-type-password" placeholder="••••••••" type="password"
                                    onChange={(e) => { SetPassword(e.currentTarget.value) }} />
                            </div>
                            <div className="flex flex-col gap-1 items-start">
                                <Label htmlFor="input-type-password">Confirm Password</Label>
                                <Input className="w-[100%]" id="input-type-password" placeholder="••••••••" type="password"
                                    onChange={(e) => { SetPasswordVerify(e.currentTarget.value) }} />
                            </div>
                            <Link onClick={() => { navigate('/login') }}>Login<Link.Icon /></Link>
                            <Button className="w-[100%]" onClick={()=>{handleRegister()}}>Register</Button>

                        </div>


                    </div>
                </Card.Footer>
            </Card>
        </div>
    )
}
export default Register