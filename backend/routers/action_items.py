from datetime import datetime
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

import models
import schemas
from database import get_db

router = APIRouter(prefix="/action-items", tags=["action-items"])


@router.get("/meeting/{meeting_id}", response_model=List[schemas.ActionItemOut])
def list_action_items(meeting_id: int, db: Session = Depends(get_db)):
    return (
        db.query(models.ActionItem)
        .filter(models.ActionItem.meeting_id == meeting_id)
        .order_by(models.ActionItem.created_at)
        .all()
    )


@router.post("/", response_model=schemas.ActionItemOut, status_code=201)
def create_action_item(payload: schemas.ActionItemCreate, db: Session = Depends(get_db)):
    meeting = db.query(models.Meeting).filter(models.Meeting.id == payload.meeting_id).first()
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")

    item = models.ActionItem(
        meeting_id=payload.meeting_id,
        text=payload.text,
        assignee=payload.assignee,
        due_date=payload.due_date,
        completed=payload.completed,
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.put("/{item_id}", response_model=schemas.ActionItemOut)
def update_action_item(
    item_id: int, payload: schemas.ActionItemUpdate, db: Session = Depends(get_db)
):
    item = db.query(models.ActionItem).filter(models.ActionItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Action item not found")

    update_data = payload.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(item, field, value)

    item.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(item)
    return item


@router.delete("/{item_id}", status_code=204)
def delete_action_item(item_id: int, db: Session = Depends(get_db)):
    item = db.query(models.ActionItem).filter(models.ActionItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Action item not found")
    db.delete(item)
    db.commit()
