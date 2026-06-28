"use client";
import { useState, useEffect, useCallback } from "react";
import type { Meeting, MeetingFilters } from "@/types";
import { fetchMeetings } from "@/services/api";

export function useMeetings(filters: MeetingFilters) {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMeetings(filters.search || undefined, filters.sort);
      setMeetings(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load meetings");
    } finally {
      setLoading(false);
    }
  }, [filters.search, filters.sort]);

  useEffect(() => {
    load();
  }, [load]);

  return { meetings, loading, error, reload: load };
}
