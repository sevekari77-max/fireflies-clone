from __future__ import annotations
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, ConfigDict


# ---------- Participant ----------

class ParticipantBase(BaseModel):
    name: str
    email: Optional[str] = None
    avatar_color: Optional[str] = None


class ParticipantCreate(ParticipantBase):
    pass


class ParticipantOut(ParticipantBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    created_at: datetime


# ---------- Transcript Segment ----------

class TranscriptSegmentBase(BaseModel):
    speaker_name: str
    start_time: float
    end_time: float
    text: str
    sequence: int = 0


class TranscriptSegmentCreate(TranscriptSegmentBase):
    meeting_id: int


class TranscriptSegmentOut(TranscriptSegmentBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    meeting_id: int


# ---------- Summary ----------

class SummaryBase(BaseModel):
    content: str


class SummaryCreate(SummaryBase):
    meeting_id: int


class SummaryOut(SummaryBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    meeting_id: int
    created_at: datetime
    updated_at: datetime


# ---------- Topic ----------

class TopicBase(BaseModel):
    title: str
    start_time: Optional[float] = None
    sequence: int = 0


class TopicCreate(TopicBase):
    meeting_id: int


class TopicOut(TopicBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    meeting_id: int


# ---------- Action Item ----------

class ActionItemBase(BaseModel):
    text: str
    assignee: Optional[str] = None
    due_date: Optional[datetime] = None
    completed: bool = False


class ActionItemCreate(ActionItemBase):
    meeting_id: int


class ActionItemUpdate(BaseModel):
    text: Optional[str] = None
    assignee: Optional[str] = None
    due_date: Optional[datetime] = None
    completed: Optional[bool] = None


class ActionItemOut(ActionItemBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    meeting_id: int
    created_at: datetime
    updated_at: datetime


# ---------- Meeting ----------

class MeetingBase(BaseModel):
    title: str
    date: datetime
    duration: int = 0  # seconds
    status: str = "completed"
    audio_url: Optional[str] = None
    preview: Optional[str] = None


class MeetingCreate(MeetingBase):
    participant_names: List[str] = []
    transcript_text: Optional[str] = None


class MeetingUpdate(BaseModel):
    title: Optional[str] = None
    date: Optional[datetime] = None
    duration: Optional[int] = None
    status: Optional[str] = None
    audio_url: Optional[str] = None
    preview: Optional[str] = None
    participant_names: Optional[List[str]] = None


class MeetingListItem(MeetingBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    created_at: datetime
    updated_at: datetime
    participants: List[ParticipantOut] = []


class MeetingDetail(MeetingListItem):
    transcript_segments: List[TranscriptSegmentOut] = []
    summary: Optional[SummaryOut] = None
    topics: List[TopicOut] = []
    action_items: List[ActionItemOut] = []
