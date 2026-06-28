import { AppShell } from "@/components/layout/AppShell";
import { Calendar } from "lucide-react";

export default function CalendarSyncPage() {
  return (
    <AppShell title="Calendar Sync">
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
        <div className="w-16 h-16 rounded-2xl bg-green-50 dark:bg-green-950/30 flex items-center justify-center mb-4">
          <Calendar size={28} className="text-green-500" />
        </div>
        <h2 className="text-xl font-bold mb-2">Calendar Sync</h2>
        <p className="text-muted-foreground text-sm max-w-sm">
          Connect your Google Calendar or Outlook to automatically invite Fireflies to your scheduled meetings. Coming soon.
        </p>
      </div>
    </AppShell>
  );
}
