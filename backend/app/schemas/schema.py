from pydantic import BaseModel, EmailStr, field_validator, ConfigDict
import re
from datetime import datetime,UTC


class register_request(BaseModel):
    username: str
    password: str
    email: EmailStr

    @field_validator("password")
    @classmethod
    def validate_password(cls, v):

        if len(v) < 8:
            raise ValueError("Password must be at least 8 characters")

        if not re.search(r"[A-Z]", v):
            raise ValueError("Must contain uppercase letter")

        if not re.search(r"[a-z]", v):
            raise ValueError("Must contain lowercase letter")

        if not re.search(r"[0-9]", v):
            raise ValueError("Must contain number")

        return v


class register_response(BaseModel):
    id: int
    username: str


class login_request(BaseModel):
    username: str
    password: str


class jwt_response(BaseModel):
    id: int
    username: str
    model_config = ConfigDict(from_attributes=True)


class search_response(BaseModel):
    id: int
    username: str


class get_room_response(BaseModel):
    id: int
    name: str

class message_data_request(BaseModel):
    room_id :int
    content : str
class chat_response(BaseModel):
    id:int
    sender_id:int
    content:str
    created_at:datetime
class send_response(BaseModel):
    id:int