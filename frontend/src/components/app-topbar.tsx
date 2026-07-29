import { useEffect, useState } from "react";
import { Bell, MessageSquare, Search } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useRouterState } from "@tanstack/react-router";

const TITLES: Record<string, { title: string; sub: string }> = {
  "/dashboard":            { title: "Operations Dashboard",  sub: "Live hospital-wide activity" },
  "/patients":             { title: "Patient Records",       sub: "Admissions, transfers, discharges" },
  "/emergency":            { title: "Emergency Triage",      sub: "Live queue · triage protocol" },
  "/doctors":              { title: "Medical Staff",         sub: "Rosters, specialties, availability" },
  "/appointments":         { title: "Appointments",          sub: "Booked · in progress · completed" },
  "/bedmanagement":        { title: "Bed Management",        sub: "Occupancy, holding, turnover" },
  "/analytics":            { title: "Analytics",             sub: "Trends, forecast, department KPIs" },
  "/reports":              { title: "Reports",               sub: "Financial · clinical · compliance" },
  "/assistant":            { title: "AI Assistant",          sub: "Clinical copilot · read-only" },
  "/settings":             { title: "Settings",              sub: "Facility profile · integrations" },
  "/superadmin/dashboard": { title: "Network Overview",      sub: "Every hospital, in one view" },
  "/superadmin/hospitals": { title: "Hospital Network",      sub: "Facilities across the group" },
  "/superadmin/analytics": { title: "Global Analytics",      sub: "Cross-facility performance" },
};

export function AppTopbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const meta = TITLES[pathname] ?? { title: "MedAI", sub: "" };

  const [now, setNow] = useState("");
  useEffect(() => {
    const update = () => {
      const d = new Date();
      const date = d.toLocaleDateString("en-IN", { weekday: "short", month: "short", day: "numeric" });
      const t = d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
      setNow(`${date} · ${t}`);
    };
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/70 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-4 px-4 md:px-6">
        <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
        <div className="min-w-0">
          <h1 className="text-[15px] font-semibold tracking-tight leading-tight truncate">
            {meta.title}
          </h1>
          <p className="text-[11px] label-micro leading-tight">{meta.sub}</p>
        </div>

        <div className="hidden md:flex ml-auto max-w-md flex-1 items-center gap-2 rounded-md border border-border/70 bg-surface/60 px-3 py-1.5 text-sm text-muted-foreground focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/20">
          <Search className="h-3.5 w-3.5" />
          <input
            className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground text-[13px]"
            placeholder="Search patients, doctors, wards…"
          />
          <kbd className="hidden lg:inline-flex items-center rounded border border-border/60 bg-background/60 px-1.5 py-0.5 text-[10px] text-muted-foreground">
            ⌘K
          </kbd>
        </div>

        <div className="flex items-center gap-1 md:ml-2 ml-auto">
          <span className="hidden md:inline text-[11px] tabular text-muted-foreground pr-2 border-r border-border/60 mr-1">
            {now}
          </span>
          <button className="relative h-8 w-8 rounded-md border border-border/60 hover:border-primary/50 hover:text-primary transition flex items-center justify-center text-muted-foreground">
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)]" />
          </button>
          <button className="h-8 w-8 rounded-md border border-border/60 hover:border-primary/50 hover:text-primary transition flex items-center justify-center text-muted-foreground">
            <MessageSquare className="h-4 w-4" />
          </button>
          <div className="ml-2 h-8 w-8 rounded-full bg-gradient-to-br from-primary to-primary-glow text-primary-foreground flex items-center justify-center text-[11px] font-semibold">
            AD
          </div>
        </div>
      </div>
    </header>
  );
}
