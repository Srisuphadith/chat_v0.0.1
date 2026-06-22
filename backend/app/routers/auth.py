from fastapi import APIRouter, Depends, HTTPException, Response, Request

from sqlalchemy.orm import Session
from ..db.session import get_db
from ..models.user import User
from ..models.message import Message
from ..models.conversation_participant import ConversationParticipant
from ..models.room import Room

router = APIRouter(prefix="/auth", tags=["auth"])

@router.get("/test")
def test(db: Session = Depends(get_db)):
    user = db.query(User).all()
    return user