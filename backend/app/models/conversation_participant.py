from datetime import datetime
from typing import Optional

from sqlalchemy import (
    ForeignKey,
    TIMESTAMP,
    text,
)
from sqlalchemy.orm import (
    Mapped,
    mapped_column,
    relationship,
)

from app.db.base import Base


class ConversationParticipant(Base):
    __tablename__ = "conversation_participants"

    room_id: Mapped[int] = mapped_column(
        ForeignKey("rooms.id"),
        primary_key=True,
    )

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        primary_key=True,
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

    room = relationship(
        "Room",
        back_populates="participants",
    )

    user = relationship(
        "User",
        back_populates="participant_rooms",
    )