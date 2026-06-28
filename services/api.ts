import type {
  Meeting,
  MeetingDetail,
  MeetingCreate,
  MeetingUpdate,
  ActionItem,
  ActionItemCreate,
  ActionItemUpdate,
  TranscriptSegment,
} from "@/types";
import { MOCK_MEETINGS } from "@/lib/mock-data";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function request<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const error = await res.text();
    throw new Error(error || `HTTP ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

// ---------- Mock store for client-side state ----------
let mockMeetings: MeetingDetail[] = JSON.parse(JSON.stringify(MOCK_MEETINGS));
let mockIdCounter = mockMeetings.length + 1;
let mockActionIdCounter = 30;

function useMock(): boolean {
  return process.env.NEXT_PUBLIC_USE_MOCK === "true" || typeof window !== "undefined";
}

// ---------- Meetings ----------

export async function fetchMeetings(
  search?: string,
  sort?: string
): Promise<Meeting[]> {
  if (useMock()) {
    let results: Meeting[] = [...mockMeetings];
    if (search) {
      const term = search.toLowerCase();
      results = results.filter(
        (m) =>
          m.title.toLowerCase().includes(term) ||
          m.participants.some((p) => p.name.toLowerCase().includes(term))
      );
    }
    if (sort === "oldest") {
      results.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    } else {
      results.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }
    return results;
  }
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (sort) params.set("sort", sort);
  return request<Meeting[]>(`/meetings/?${params}`);
}

export async function fetchMeeting(id: number): Promise<MeetingDetail> {
  if (useMock()) {
    const m = mockMeetings.find((m) => m.id === id);
    if (!m) throw new Error("Meeting not found");
    return m;
  }
  return request<MeetingDetail>(`/meetings/${id}`);
}

export async function createMeeting(data: MeetingCreate): Promise<MeetingDetail> {
  if (useMock()) {
    const newMeeting: MeetingDetail = {
      id: mockIdCounter++,
      title: data.title,
      date: data.date,
      duration: data.duration,
      status: data.status,
      audio_url: data.audio_url || null,
      preview: data.preview || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      participants: data.participant_names.map((name, i) => ({
        id: 100 + i,
        name,
        email: null,
        avatar_color: ["#6366f1","#0ea5e9","#10b981","#f59e0b","#ef4444"][i % 5],
        created_at: new Date().toISOString(),
      })),
      transcript_segments: [],
      summary: null,
      topics: [],
      action_items: [],
    };
    mockMeetings.unshift(newMeeting);
    return newMeeting;
  }
  return request<MeetingDetail>("/meetings/", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateMeeting(
  id: number,
  data: MeetingUpdate
): Promise<MeetingDetail> {
  if (useMock()) {
    const idx = mockMeetings.findIndex((m) => m.id === id);
    if (idx === -1) throw new Error("Meeting not found");
    const meeting = { ...mockMeetings[idx], ...data, updated_at: new Date().toISOString() };
    if (data.participant_names) {
      meeting.participants = data.participant_names.map((name, i) => ({
        id: 200 + i,
        name,
        email: null,
        avatar_color: ["#6366f1","#0ea5e9","#10b981","#f59e0b","#ef4444"][i % 5],
        created_at: new Date().toISOString(),
      }));
    }
    mockMeetings[idx] = meeting as MeetingDetail;
    return mockMeetings[idx];
  }
  return request<MeetingDetail>(`/meetings/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteMeeting(id: number): Promise<void> {
  if (useMock()) {
    mockMeetings = mockMeetings.filter((m) => m.id !== id);
    return;
  }
  return request<void>(`/meetings/${id}`, { method: "DELETE" });
}

// ---------- Transcripts ----------

export async function fetchTranscript(
  meetingId: number
): Promise<TranscriptSegment[]> {
  if (useMock()) {
    const m = mockMeetings.find((m) => m.id === meetingId);
    return m?.transcript_segments || [];
  }
  return request<TranscriptSegment[]>(`/transcripts/${meetingId}`);
}

// ---------- Action Items ----------

export async function createActionItem(
  data: ActionItemCreate
): Promise<ActionItem> {
  if (useMock()) {
    const item: ActionItem = {
      id: mockActionIdCounter++,
      meeting_id: data.meeting_id,
      text: data.text,
      assignee: data.assignee || null,
      due_date: data.due_date || null,
      completed: data.completed || false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    const m = mockMeetings.find((m) => m.id === data.meeting_id);
    if (m) m.action_items.push(item);
    return item;
  }
  return request<ActionItem>("/action-items/", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateActionItem(
  id: number,
  data: ActionItemUpdate,
  meetingId?: number
): Promise<ActionItem> {
  if (useMock()) {
    let found: ActionItem | undefined;
    for (const m of mockMeetings) {
      const idx = m.action_items.findIndex((a) => a.id === id);
      if (idx !== -1) {
        m.action_items[idx] = {
          ...m.action_items[idx],
          ...data,
          updated_at: new Date().toISOString(),
        };
        found = m.action_items[idx];
        break;
      }
    }
    if (!found) throw new Error("Action item not found");
    return found;
  }
  return request<ActionItem>(`/action-items/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteActionItem(
  id: number
): Promise<void> {
  if (useMock()) {
    for (const m of mockMeetings) {
      const idx = m.action_items.findIndex((a) => a.id === id);
      if (idx !== -1) {
        m.action_items.splice(idx, 1);
        return;
      }
    }
    return;
  }
  return request<void>(`/action-items/${id}`, { method: "DELETE" });
}
