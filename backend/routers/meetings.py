from datetime import datetime
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

import models
import schemas
from database import get_db

router = APIRouter(prefix="/meetings", tags=["meetings"])


def get_or_create_participant(db: Session, name: str) -> models.Participant:
    participant = db.query(models.Participant).filter(
        models.Participant.name == name
    ).first()
    if not participant:
        colors = ["#6366f1", "#0ea5e9", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"]
        color = colors[hash(name) % len(colors)]
        participant = models.Participant(name=name, avatar_color=color)
        db.add(participant)
        db.flush()
    return participant


@router.get("/", response_model=List[schemas.MeetingListItem])
def list_meetings(
    search: Optional[str] = Query(None),
    sort: Optional[str] = Query("newest"),
    db: Session = Depends(get_db),
):
    query = db.query(models.Meeting)

    if search:
        term = f"%{search}%"
        query = query.filter(models.Meeting.title.ilike(term))

    if sort == "oldest":
        query = query.order_by(models.Meeting.date.asc())
    else:
        query = query.order_by(models.Meeting.date.desc())

    return query.all()


@router.get("/{meeting_id}", response_model=schemas.MeetingDetail)
def get_meeting(meeting_id: int, db: Session = Depends(get_db)):
    meeting = db.query(models.Meeting).filter(models.Meeting.id == meeting_id).first()
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")
    return meeting


@router.post("/", response_model=schemas.MeetingDetail, status_code=201)
def create_meeting(payload: schemas.MeetingCreate, db: Session = Depends(get_db)):
    meeting = models.Meeting(
        title=payload.title,
        date=payload.date,
        duration=payload.duration,
        status=payload.status,
        audio_url=payload.audio_url,
        preview=payload.preview,
    )
    db.add(meeting)
    db.flush()

    for name in payload.participant_names:
        participant = get_or_create_participant(db, name.strip())
        if participant not in meeting.participants:
            meeting.participants.append(participant)

    if payload.transcript_text:
        lines = payload.transcript_text.strip().split("\n")
        for i, line in enumerate(lines):
            if not line.strip():
                continue
            segment = models.TranscriptSegment(
                meeting_id=meeting.id,
                speaker_name="Speaker",
                start_time=float(i * 30),
                end_time=float((i + 1) * 30),
                text=line.strip(),
                sequence=i,
            )
            db.add(segment)

    db.commit()
    db.refresh(meeting)
    return meeting


@router.put("/{meeting_id}", response_model=schemas.MeetingDetail)
def update_meeting(
    meeting_id: int, payload: schemas.MeetingUpdate, db: Session = Depends(get_db)
):
    meeting = db.query(models.Meeting).filter(models.Meeting.id == meeting_id).first()
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")

    update_data = payload.model_dump(exclude_unset=True)
    participant_names = update_data.pop("participant_names", None)

    for field, value in update_data.items():
        setattr(meeting, field, value)

    if participant_names is not None:
        meeting.participants = []
        for name in participant_names:
            participant = get_or_create_participant(db, name.strip())
            meeting.participants.append(participant)

    meeting.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(meeting)
    return meeting


@router.delete("/{meeting_id}", status_code=204)
def delete_meeting(meeting_id: int, db: Session = Depends(get_db)):
    meeting = db.query(models.Meeting).filter(models.Meeting.id == meeting_id).first()
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")
    db.delete(meeting)
    db.commit()
