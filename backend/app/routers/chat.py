from fastapi import APIRouter, Depends, HTTPException, status
# from datetime import timedelta
# import logging

from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from sqlalchemy.orm import Session, joinedload
from ..db.session import get_db

from ..models.user import User
from ..models.message import Message
from ..models.conversation_participant import ConversationParticipant
from ..models.room import Room
from ..utils.jwt import get_current_user
from ..schemas.schema import (jwt_response, get_room_response, 
                              message_data_request,chat_response,
                              send_response)
from typing import List
# from typing import List
router = APIRouter(prefix="/chat", tags=["chat"])


@router.get('/getroom', response_model=List[get_room_response])
def get_room(user_data: jwt_response = Depends(get_current_user), db: Session = Depends(get_db)):
    room = (db.query(Room).join(Room.participants).filter(
        ConversationParticipant.user_id == user_data.id).all())
    return room


@router.get('/getchat',response_model=List[chat_response])
def get_chat(room_id: int, user_data: jwt_response = Depends(get_current_user), db: Session = Depends(get_db)):
    room = (db.query(Room)
            .join(Room.participants)
            .filter(ConversationParticipant.user_id == user_data.id,
                    Room.id == room_id)
            .one_or_none())
    if room is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="room not found")
    chat = (db.query(Message)
            .filter(Message.room_id == room.id)
            .all())
    return chat


@router.post('/sendmessage',response_model=send_response)
def send_message(req_data: message_data_request, user_data: jwt_response = Depends(get_current_user), db: Session = Depends(get_db)):
    room = (db.query(Room)
            .join(Room.participants)
            .filter(ConversationParticipant.user_id == user_data.id,
                    Room.id == req_data.room_id)
            .one_or_none())
    if room is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="room not found")
    content = Message(
        sender_id=user_data.id,
        room_id=room.id,
        content=req_data.content
    )
    try:
        db.add(content)
        db.commit()
        db.refresh(content)
    except IntegrityError:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail="can't send message")
    except SQLAlchemyError:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="SQL error")
    return content
