import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface KpiCardProps {
  label: string;
  value: string | number;
  delta?: number;
  hint?: string;
  icon?: LucideIcon;
  accent?: "primary" | "success" | "warning" | "danger";
}

const accentBg: Record<string, string> = {
  primary: "from-primary/15 to-primary/5 text-primary",
  success: "from-emerald-400/15 to-emerald-400/5 text-emerald-300",
  warning: "from-amber-400/15 to-amber-400/5 text-amber-300",
  danger:  "from-rose-400/15 to-rose-400/5 text-rose-300",
};

export function KpiCard({ label, value, delta, hint, icon: Icon, accent = "primary" }: KpiCardProps) {
  const positive = (delta ?? 0) >= 0;
  return (
    <div className="panel p-5 flex flex-col gap-4 relative overflow-hidden">
      <div
        aria-hidden
        className={cn(
          "absolute inset-x-0 -top-24 h-40 bg-gradient-to-b blur-2xl opacity-70 pointer-events-none",
          accentBg[accent],
        )}
      />
      <div className="flex items-start justify-between relative">
        <span className="label-micro">{label}</span>
        {Icon && (
          <div className={cn("h-8 w-8 rounded-md flex items-center justify-center bg-surface-elevated border border-border/60", accentBg[accent].split(" ").pop())}>
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>
      <div className="relative">
        <div className="text-3xl font-semibold tabular tracking-tight">{value}</div>
        <div className="mt-1 flex items-center gap-2 text-[11px]">
          {typeof delta === "number" && (
            <span
              className={cn(
                "inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 font-medium tabular",
                positive
                  ? "bg-emerald-500/10 text-emerald-300"
                  : "bg-rose-500/10 text-rose-300",
              )}
            >
              {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
              {Math.abs(delta).toFixed(1)}%
            </span>
          )}
          {hint && <span className="text-muted-foreground">{hint}</span>}
        </div>
      </div>
    </div>
  );
}
