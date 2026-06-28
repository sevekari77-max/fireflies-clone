import { AppShell } from "@/components/layout/AppShell";
import { Settings, User, Bell, Lock, Palette, Cpu, Key } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const SETTINGS_SECTIONS = [
  {
    icon: User,
    title: "Profile",
    description: "Manage your name, avatar, and account details.",
    badge: null,
  },
  {
    icon: Bell,
    title: "Notifications",
    description: "Configure email and push notification preferences.",
    badge: null,
  },
  {
    icon: Lock,
    title: "Privacy & Security",
    description: "Control data access, privacy settings, and two-factor authentication.",
    badge: null,
  },
  {
    icon: Palette,
    title: "Appearance",
    description: "Choose your theme, language, and display preferences.",
    badge: null,
  },
  {
    icon: Cpu,
    title: "AI & Transcription",
    description: "Configure AI model settings, language, and transcript accuracy.",
    badge: "Coming Soon",
  },
  {
    icon: Key,
    title: "API Keys",
    description: "Generate and manage API keys for third-party integrations.",
    badge: "Coming Soon",
  },
];

export default function SettingsPage() {
  return (
    <AppShell title="Settings">
      <div className="max-w-2xl mx-auto px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Settings size={22} className="text-primary" />
            <h1 className="text-2xl font-bold">Settings</h1>
          </div>
          <p className="text-muted-foreground text-sm">
            Manage your account, preferences, and integrations.
          </p>
        </div>

        {/* Profile placeholder */}
        <div className="bg-card border border-border rounded-xl p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-2xl font-bold">
              JD
            </div>
            <div>
              <p className="font-semibold text-lg">John Doe</p>
              <p className="text-sm text-muted-foreground">john@company.com</p>
              <p className="text-xs text-muted-foreground mt-1">
                Free Plan &middot; Member since Jan 2024
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {SETTINGS_SECTIONS.map(({ icon: Icon, title, description, badge }) => (
            <div
              key={title}
              className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl hover:border-primary/20 hover:shadow-sm transition-all cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                <Icon size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-sm">{title}</p>
                  {badge && (
                    <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4">
                      {badge}
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
