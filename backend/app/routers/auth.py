from fastapi import APIRouter, Depends, HTTPException, Response, status
from datetime import timedelta
import logging

from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from sqlalchemy.orm import Session
from ..db.session import get_db

from ..models.user import User
from ..models.message import Message
from ..models.conversation_participant import ConversationParticipant
from ..models.room import Room

from ..utils.cookie import set_token, unset_token
from ..utils.jwt import create_access_token, get_current_user
from ..schemas.schema import register_request, register_response, login_request, jwt_response


from pwdlib import PasswordHash
import secrets

password_hash = PasswordHash.recommended()
logger = logging.getLogger(__name__)

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=register_response, status_code=status.HTTP_201_CREATED)
def register_user(req_data: register_request, response: Response, db: Session = Depends(get_db)):
    hashed_password = password_hash.hash(req_data.password)
    user = User(
        username=req_data.username,
        password_hash=hashed_password,
        email=req_data.email
    )
    try:
        db.add(user)
        db.commit()
        db.refresh(user)
    except IntegrityError as e:
        db.rollback()
        logger.exception(e)
        raise HTTPException(status_code=status.HTTP_409_CONFLICT,
                            detail="username or email already exists")
    except SQLAlchemyError as e:
        db.rollback()
        logger.exception(e)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="register failed")
    access_token = create_access_token(data={"sub": str(user.id)},
                                       expires_delta=timedelta(minutes=30))
    set_token(response=response, access_token=access_token)
    return user


@router.post("/login", response_model=register_response, status_code=status.HTTP_200_OK)
def login_user(req_data: login_request, response: Response, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.username ==
                                 req_data.username).one_or_none()
    if user is None or not password_hash.verify(req_data.password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
                            detail="Invalid username or password")
    access_token = create_access_token(data={"sub": str(user.id)},
                                       expires_delta=timedelta(minutes=30))
    set_token(response=response, access_token=access_token)
    return user


@router.delete("/logout")
def logout_user(response: Response, user_data: jwt_response = Depends(get_current_user)):
    unset_token(response=response)
    return {"message": "logout successfully"}


@router.get("/me",response_model= jwt_response)
def me_user(user_data: jwt_response = Depends(get_current_user)):
    return user_data
