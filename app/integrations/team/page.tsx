import { AppShell } from "@/components/layout/AppShell";
import { Users } from "lucide-react";

export default function TeamPage() {
  return (
    <AppShell title="Team">
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 flex items-center justify-center mb-4">
          <Users size={28} className="text-indigo-500" />
        </div>
        <h2 className="text-xl font-bold mb-2">Team Collaboration</h2>
        <p className="text-muted-foreground text-sm max-w-sm">
          Invite teammates, share meeting libraries, and collaborate on notes and action items. Coming soon.
        </p>
      </div>
    </AppShell>
  );
}
