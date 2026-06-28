import { AppShell } from "@/components/layout/AppShell";
import { Star } from "lucide-react";

export default function FavoritesPage() {
  return (
    <AppShell title="Favorites">
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
        <div className="w-16 h-16 rounded-2xl bg-yellow-50 dark:bg-yellow-950/30 flex items-center justify-center mb-4">
          <Star size={28} className="text-yellow-500" />
        </div>
        <h2 className="text-xl font-bold mb-2">Favorites</h2>
        <p className="text-muted-foreground text-sm max-w-sm">
          Star important meetings to find them quickly here. Coming soon.
        </p>
      </div>
    </AppShell>
  );
}
