import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Video,
  Calendar,
  Users,
  Database,
  Slack,
  Github,
  Globe,
  Zap,
} from "lucide-react";

const INTEGRATIONS = [
  {
    icon: Video,
    name: "Zoom",
    description: "Automatically join and record your Zoom meetings. Get transcripts and summaries delivered instantly.",
    category: "Video Conferencing",
    color: "bg-blue-500",
  },
  {
    icon: Video,
    name: "Google Meet",
    description: "Connect Fireflies to Google Meet to transcribe and summarize your Google meetings automatically.",
    category: "Video Conferencing",
    color: "bg-green-500",
  },
  {
    icon: Video,
    name: "Microsoft Teams",
    description: "Integrate with Teams to capture every conversation and turn meetings into searchable knowledge.",
    category: "Video Conferencing",
    color: "bg-purple-600",
  },
  {
    icon: Calendar,
    name: "Google Calendar",
    description: "Sync your calendar so Fireflies knows when to join meetings automatically.",
    category: "Calendar",
    color: "bg-yellow-500",
  },
  {
    icon: Calendar,
    name: "Outlook Calendar",
    description: "Connect Outlook to enable automatic meeting bot invites from your schedule.",
    category: "Calendar",
    color: "bg-blue-600",
  },
  {
    icon: Database,
    name: "Salesforce CRM",
    description: "Push meeting notes, summaries, and action items directly into Salesforce contact and deal records.",
    category: "CRM",
    color: "bg-sky-600",
  },
  {
    icon: Database,
    name: "HubSpot",
    description: "Sync meeting intelligence with HubSpot to keep your CRM up to date automatically.",
    category: "CRM",
    color: "bg-orange-500",
  },
  {
    icon: Slack,
    name: "Slack",
    description: "Receive meeting summaries and action items directly in your Slack channels.",
    category: "Communication",
    color: "bg-emerald-500",
  },
  {
    icon: Globe,
    name: "Zapier",
    description: "Connect Fireflies to 5,000+ apps and automate your meeting workflows.",
    category: "Automation",
    color: "bg-orange-600",
  },
  {
    icon: Github,
    name: "Notion",
    description: "Export meeting notes and summaries to your Notion workspace automatically.",
    category: "Productivity",
    color: "bg-gray-700",
  },
  {
    icon: Zap,
    name: "Asana",
    description: "Convert action items from meetings directly into Asana tasks.",
    category: "Project Management",
    color: "bg-pink-500",
  },
  {
    icon: Users,
    name: "Team Collaboration",
    description: "Share meetings, notes, and insights with your entire team in one workspace.",
    category: "Team",
    color: "bg-indigo-500",
  },
];

export default function IntegrationsPage() {
  return (
    <AppShell title="Integrations">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">Integrations</h1>
          <p className="text-muted-foreground text-sm">
            Connect Fireflies with your favorite tools to automate workflows and keep your team in sync.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INTEGRATIONS.map(({ icon: Icon, name, description, category, color }) => (
            <div
              key={name}
              className="bg-card border border-border rounded-xl p-5 flex flex-col gap-4 hover:shadow-md hover:border-primary/20 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center`}>
                  <Icon size={20} className="text-white" />
                </div>
                <Badge variant="secondary" className="text-[10px] px-2">
                  {category}
                </Badge>
              </div>
              <div>
                <h3 className="font-semibold text-sm mb-1">{name}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {description}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-full text-xs h-8 mt-auto"
                disabled
              >
                Coming Soon
              </Button>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
