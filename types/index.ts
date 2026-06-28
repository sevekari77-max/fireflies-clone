export type MeetingStatus = "completed" | "processing" | "scheduled";

export interface Participant {
  id: number;
  name: string;
  email: string | null;
  avatar_color: string | null;
  created_at: string;
}

export interface TranscriptSegment {
  id: number;
  meeting_id: number;
  speaker_name: string;
  start_time: number;
  end_time: number;
  text: string;
  sequence: number;
}

export interface Summary {
  id: number;
  meeting_id: number;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface Topic {
  id: number;
  meeting_id: number;
  title: string;
  start_time: number | null;
  sequence: number;
}

export interface ActionItem {
  id: number;
  meeting_id: number;
  text: string;
  assignee: string | null;
  due_date: string | null;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface Meeting {
  id: number;
  title: string;
  date: string;
  duration: number; // seconds
  status: MeetingStatus;
  audio_url: string | null;
  preview: string | null;
  created_at: string;
  updated_at: string;
  participants: Participant[];
}

export interface MeetingDetail extends Meeting {
  transcript_segments: TranscriptSegment[];
  summary: Summary | null;
  topics: Topic[];
  action_items: ActionItem[];
}

export interface MeetingCreate {
  title: string;
  date: string;
  duration: number;
  status: MeetingStatus;
  audio_url?: string;
  preview?: string;
  participant_names: string[];
  transcript_text?: string;
}

export interface MeetingUpdate {
  title?: string;
  date?: string;
  duration?: number;
  status?: MeetingStatus;
  audio_url?: string;
  preview?: string;
  participant_names?: string[];
}

export interface ActionItemCreate {
  meeting_id: number;
  text: string;
  assignee?: string;
  due_date?: string;
  completed?: boolean;
}

export interface ActionItemUpdate {
  text?: string;
  assignee?: string;
  due_date?: string;
  completed?: boolean;
}

export type SortOrder = "newest" | "oldest";

export interface MeetingFilters {
  search: string;
  sort: SortOrder;
}
