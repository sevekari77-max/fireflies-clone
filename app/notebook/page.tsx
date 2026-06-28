import { AppShell } from "@/components/layout/AppShell";
import { BookOpen } from "lucide-react";

export default function NotebookPage() {
  return (
    <AppShell title="Notebook">
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center mb-4">
          <BookOpen size={28} className="text-blue-500" />
        </div>
        <h2 className="text-xl font-bold mb-2">Notebook</h2>
        <p className="text-muted-foreground text-sm max-w-sm">
          A collaborative workspace for meeting notes, summaries, and team knowledge. Coming soon.
        </p>
      </div>
    </AppShell>
  );
}
