"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Mic2,
  LayoutDashboard,
  Settings,
  Puzzle,
  Users,
  Calendar,
  Search,
  ChevronRight,
  Zap,
  Star,
  BookOpen,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const NAV_ITEMS = [
  { href: "/", icon: LayoutDashboard, label: "Meetings" },
  { href: "/search", icon: Search, label: "Search" },
  { href: "/favorites", icon: Star, label: "Favorites" },
  { href: "/notebook", icon: BookOpen, label: "Notebook" },
];

const INTEGRATION_ITEMS = [
  { href: "/integrations", icon: Puzzle, label: "Integrations", badge: "Coming soon" },
  { href: "/integrations/calendar", icon: Calendar, label: "Calendar Sync", badge: "Coming soon" },
  { href: "/integrations/team", icon: Users, label: "Team", badge: "Coming soon" },
];

interface SidebarProps {
  collapsed?: boolean;
}

export function Sidebar({ collapsed = false }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "flex flex-col h-full bg-[hsl(var(--sidebar-bg))] border-r border-[hsl(var(--sidebar-border))] transition-all duration-300",
        collapsed ? "w-16" : "w-60"
      )}
    >
      {/* Logo */}
      <div className={cn("flex items-center gap-2.5 px-4 py-4 border-b border-[hsl(var(--sidebar-border))]", collapsed && "justify-center px-0")}>
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground flex-shrink-0">
          <Mic2 size={16} strokeWidth={2.5} />
        </div>
        {!collapsed && (
          <span className="font-bold text-[15px] text-foreground tracking-tight">
            Fireflies
          </span>
        )}
      </div>

      {/* Add to meeting button */}
      {!collapsed && (
        <div className="px-3 py-3">
          <button className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
            <Zap size={15} strokeWidth={2.5} />
            <span>Add Fireflies to meeting</span>
          </button>
        </div>
      )}
      {collapsed && (
        <div className="px-2 py-3">
          <button className="w-full flex items-center justify-center py-2.5 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity">
            <Zap size={16} strokeWidth={2.5} />
          </button>
        </div>
      )}

      {/* Main nav */}
      <nav className="flex-1 px-2 py-2 space-y-0.5 overflow-y-auto scrollbar-thin">
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors group",
                collapsed && "justify-center px-0 py-2",
                isActive
                  ? "bg-[hsl(var(--sidebar-active))] text-[hsl(var(--sidebar-active-text))] font-medium"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon size={17} className="flex-shrink-0" />
              {!collapsed && <span>{label}</span>}
              {!collapsed && isActive && (
                <ChevronRight size={14} className="ml-auto opacity-50" />
              )}
            </Link>
          );
        })}

        {/* Section header */}
        {!collapsed && (
          <div className="pt-4 pb-1 px-3">
            <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest">
              Integrations
            </p>
          </div>
        )}
        {collapsed && <div className="pt-3" />}

        {INTEGRATION_ITEMS.map(({ href, icon: Icon, label, badge }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
              collapsed && "justify-center px-0",
              "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Icon size={17} className="flex-shrink-0" />
            {!collapsed && (
              <>
                <span>{label}</span>
                <Badge
                  variant="secondary"
                  className="ml-auto text-[10px] px-1.5 py-0 h-4 bg-muted text-muted-foreground"
                >
                  Soon
                </Badge>
              </>
            )}
          </Link>
        ))}
      </nav>

      {/* Bottom: Settings */}
      <div className="px-2 pb-3 border-t border-[hsl(var(--sidebar-border))] pt-2">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors",
            collapsed && "justify-center px-0"
          )}
        >
          <Settings size={17} />
          {!collapsed && <span>Settings</span>}
        </Link>
      </div>
    </aside>
  );
}
