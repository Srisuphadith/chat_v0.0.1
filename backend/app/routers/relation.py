from fastapi import APIRouter, Depends, HTTPException, status
# from datetime import timedelta
# import logging

from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from sqlalchemy.orm import Session
from ..db.session import get_db

from ..models.user import User
from ..models.message import Message
from ..models.conversation_participant import ConversationParticipant
from ..models.room import Room
from ..utils.jwt import get_current_user
from ..schemas.schema import jwt_response
# from typing import List
router = APIRouter(prefix="/relation", tags=["relation"])


@router.post("/add")
def search_user(add_username: str, user_data: jwt_response = Depends(get_current_user), db: Session = Depends(get_db)):
    user = (db.query(User)
            .filter(User.username == add_username,
                    User.deleted_at.is_(None))
            .one_or_none())
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="user not found")
    if user.id == user_data.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="can't add yourself")
    usernames_room = sorted([user_data.username, user.username])
    room_name = f"{usernames_room[0]}-{usernames_room[1]}"
    room = Room(
        name=room_name,
        type="private"
    )
    try:
        db.add(room)
        db.flush()
        conversation1 = ConversationParticipant(
            room_id=room.id,
            user_id=user_data.id
        )
        conversation2 = ConversationParticipant(
            room_id=room.id,
            user_id=user.id
        )
        db.add_all([conversation1, conversation2])
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail="create room failed")
    return {"message": "add friend successfully","room_id":room.id}
