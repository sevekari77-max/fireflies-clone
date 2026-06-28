"use client";
import { useState, useEffect, useCallback } from "react";
import type { MeetingDetail } from "@/types";
import { fetchMeeting } from "@/services/api";

export function useMeeting(id: number) {
  const [meeting, setMeeting] = useState<MeetingDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMeeting(id);
      setMeeting(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load meeting");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  return { meeting, setMeeting, loading, error, reload: load };
}
