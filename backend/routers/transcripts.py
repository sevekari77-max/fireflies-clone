from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

import models
import schemas
from database import get_db

router = APIRouter(prefix="/transcripts", tags=["transcripts"])


@router.get("/{meeting_id}", response_model=List[schemas.TranscriptSegmentOut])
def get_transcript(meeting_id: int, db: Session = Depends(get_db)):
    meeting = db.query(models.Meeting).filter(models.Meeting.id == meeting_id).first()
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")
    segments = (
        db.query(models.TranscriptSegment)
        .filter(models.TranscriptSegment.meeting_id == meeting_id)
        .order_by(models.TranscriptSegment.sequence)
        .all()
    )
    return segments


@router.post("/{meeting_id}/segments", response_model=schemas.TranscriptSegmentOut, status_code=201)
def add_segment(
    meeting_id: int,
    payload: schemas.TranscriptSegmentCreate,
    db: Session = Depends(get_db),
):
    meeting = db.query(models.Meeting).filter(models.Meeting.id == meeting_id).first()
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")

    segment = models.TranscriptSegment(
        meeting_id=meeting_id,
        speaker_name=payload.speaker_name,
        start_time=payload.start_time,
        end_time=payload.end_time,
        text=payload.text,
        sequence=payload.sequence,
    )
    db.add(segment)
    db.commit()
    db.refresh(segment)
    return segment
