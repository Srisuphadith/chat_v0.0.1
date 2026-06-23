from datetime import datetime
from typing import Optional

from sqlalchemy import (
    BigInteger,
    Enum,
    ForeignKey,
    String,
    TIMESTAMP,
    text,
)
from sqlalchemy.orm import (
    Mapped,
    mapped_column,
    relationship,
)

from app.db.base import Base


class Room(Base):
    __tablename__ = "rooms"

    id: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True,
    )

    name: Mapped[Optional[str]] = mapped_column(
        String(100),
        unique=True
    )

    type: Mapped[str] = mapped_column(
        Enum("private", "group", name="room_type"),
        nullable=False,
    )

    last_message_id: Mapped[Optional[int]] = mapped_column(
        ForeignKey("messages.id")
    )

    created_at: Mapped[datetime] = mapped_column(
        TIMESTAMP,
        nullable=False,
        server_default=text("CURRENT_TIMESTAMP"),
    )

    updated_at: Mapped[Optional[datetime]] = mapped_column(
        TIMESTAMP
    )

    deleted_at: Mapped[Optional[datetime]] = mapped_column(
        TIMESTAMP
    )

    messages = relationship(
        "Message",
        back_populates="room",
        foreign_keys="Message.room_id",
    )

    participants = relationship(
        "ConversationParticipant",
        back_populates="room",
    )

    last_message = relationship(
        "Message",
        foreign_keys=[last_message_id],
    )