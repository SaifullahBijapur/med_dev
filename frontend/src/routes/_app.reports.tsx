import { createFileRoute } from "@tanstack/react-router";
import { Download, FileText } from "lucide-react";

export const Route = createFileRoute("/_app/reports")({
  head: () => ({
    meta: [
      { title: "Reports · MedAI" },
      { name: "description", content: "Financial, clinical and compliance reports for the hospital operations team." },
      { property: "og:title", content: "Reports · MedAI" },
      { property: "og:description", content: "Financial, clinical and compliance reports." },
    ],
  }),
  component: ReportsPage,
});

const REPORTS = [
  { name: "Monthly Financial Summary", type: "Financial",  period: "Nov 2026", size: "1.2 MB", updated: "2h ago" },
  { name: "ICU Utilization Report",    type: "Clinical",   period: "Weekly",   size: "820 KB", updated: "6h ago" },
  { name: "Emergency Response KPIs",   type: "Clinical",   period: "Daily",    size: "410 KB", updated: "1h ago" },
  { name: "Bed Turnover Analysis",     type: "Operations", period: "Weekly",   size: "700 KB", updated: "1d ago" },
  { name: "Insurance Claims Digest",   type: "Financial",  period: "Monthly",  size: "2.1 MB", updated: "3d ago" },
  { name: "Compliance Audit Trail",    type: "Compliance", period: "Quarterly",size: "3.4 MB", updated: "1w ago" },
];

function ReportsPage() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {REPORTS.map(r => (
          <div key={r.name} className="panel p-5 flex flex-col gap-3 hover:border-primary/40 transition group">
            <div className="flex items-start justify-between">
              <div className="h-9 w-9 rounded-md bg-primary/10 border border-primary/30 text-primary flex items-center justify-center">
                <FileText className="h-4 w-4" />
              </div>
              <span className="text-[10px] label-micro">{r.type}</span>
            </div>
            <div>
              <h3 className="text-sm font-semibold">{r.name}</h3>
              <p className="text-[11.5px] text-muted-foreground">{r.period} · updated {r.updated}</p>
            </div>
            <div className="mt-auto pt-3 border-t border-border/60 flex items-center justify-between">
              <span className="text-[11px] tabular text-muted-foreground">{r.size}</span>
              <button className="text-[11.5px] inline-flex items-center gap-1 text-primary group-hover:underline">
                <Download className="h-3 w-3" /> Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
