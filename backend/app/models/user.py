from datetime import datetime
from typing import Optional

from sqlalchemy import BigInteger, String, Text, TIMESTAMP,text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True,
    )

    username: Mapped[str] = mapped_column(
        String(50),
        unique=True,
        nullable=False,
    )

    email: Mapped[str] = mapped_column(
        String(255),
        unique=True,
        nullable=False,
    )

    password_hash: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    first_name: Mapped[Optional[str]] = mapped_column(
        String(100)
    )

    last_name: Mapped[Optional[str]] = mapped_column(
        String(100)
    )

    bio: Mapped[Optional[str]] = mapped_column(
        Text
    )

    created_at: Mapped[datetime] = mapped_column(
        TIMESTAMP,
        nullable=False,
        server_default=text("CURRENT_TIMESTAMP")
    )

    updated_at: Mapped[Optional[datetime]] = mapped_column(
        TIMESTAMP
    )

    deleted_at: Mapped[Optional[datetime]] = mapped_column(
        TIMESTAMP
    )

    messages = relationship(
        "Message",
        back_populates="sender",
    )

    participant_rooms = relationship(
        "ConversationParticipant",
        back_populates="user",
    )