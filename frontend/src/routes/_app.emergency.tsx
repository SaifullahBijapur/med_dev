import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Clock, Radio } from "lucide-react";
import { emergencyQueue, type EmergencyCase } from "@/lib/mock-data";

export const Route = createFileRoute("/_app/emergency")({
  head: () => ({
    meta: [
      { title: "Emergency · MedAI" },
      { name: "description", content: "Live emergency triage queue with immediate, urgent and delayed cases." },
      { property: "og:title", content: "Emergency · MedAI" },
      { property: "og:description", content: "Live emergency triage queue." },
    ],
  }),
  component: EmergencyPage,
});

const TRIAGE: Record<EmergencyCase["triage"], { ring: string; badge: string }> = {
  Immediate: { ring: "border-l-rose-400",   badge: "bg-rose-500/15 text-rose-300 border-rose-500/30" },
  Urgent:    { ring: "border-l-amber-400",  badge: "bg-amber-500/15 text-amber-300 border-amber-500/30" },
  Delayed:   { ring: "border-l-emerald-400",badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30" },
};

function EmergencyPage() {
  const counts = emergencyQueue.reduce<Record<string, number>>((acc, c) => {
    acc[c.triage] = (acc[c.triage] ?? 0) + 1; return acc;
  }, {});

  return (
    <div className="space-y-5">
      <div className="panel p-4 flex items-center gap-3">
        <span className="flex h-2.5 w-2.5 rounded-full bg-rose-400 shadow-[0_0_10px_theme(colors.rose.400)] animate-pulse" />
        <div>
          <div className="text-sm font-semibold flex items-center gap-1.5"><Radio className="h-3.5 w-3.5 text-rose-400" /> ER live feed</div>
          <div className="label-micro">Updates every 30s · triage protocol START</div>
        </div>
        <div className="ml-auto flex items-center gap-4 text-[12px] tabular">
          <span className="text-rose-300">Immediate <b className="text-base ml-1">{counts.Immediate ?? 0}</b></span>
          <span className="text-amber-300">Urgent <b className="text-base ml-1">{counts.Urgent ?? 0}</b></span>
          <span className="text-emerald-300">Delayed <b className="text-base ml-1">{counts.Delayed ?? 0}</b></span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {(["Immediate", "Urgent", "Delayed"] as const).map(t => (
          <div key={t} className="panel p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold flex items-center gap-1.5">
                <AlertTriangle className={`h-3.5 w-3.5 ${t==="Immediate"?"text-rose-400":t==="Urgent"?"text-amber-400":"text-emerald-400"}`}/> {t}
              </h2>
              <span className="text-xs tabular text-muted-foreground">{counts[t] ?? 0} cases</span>
            </div>
            <ul className="space-y-2">
              {emergencyQueue.filter(c => c.triage === t).map(c => (
                <li key={c.id} className={`rounded-md border-l-2 ${TRIAGE[t].ring} bg-surface-elevated/50 p-3`}>
                  <div className="flex items-center justify-between">
                    <div className="font-medium text-[13px]">{c.patient}</div>
                    <span className={`text-[10px] px-2 py-0.5 rounded border font-medium ${TRIAGE[t].badge}`}>Bay {c.bay}</span>
                  </div>
                  <div className="text-[12px] text-muted-foreground mt-0.5">{c.complaint}</div>
                  <div className="text-[10.5px] text-muted-foreground mt-1.5 flex items-center gap-1"><Clock className="h-3 w-3" /> Arrived {c.arrived}</div>
                </li>
              ))}
              {(counts[t] ?? 0) === 0 && (
                <li className="text-center py-6 text-muted-foreground text-[12px]">Queue clear</li>
              )}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
