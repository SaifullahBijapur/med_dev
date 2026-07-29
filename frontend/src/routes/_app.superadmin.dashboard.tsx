import { createFileRoute } from "@tanstack/react-router";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { hospitals, patientTrend, currency } from "@/lib/mock-data";
import { Building2, Users, Activity, IndianRupee } from "lucide-react";
import { KpiCard } from "@/components/ui/kpi-card";

export const Route = createFileRoute("/_app/superadmin/dashboard")({
  head: () => ({
    meta: [
      { title: "Network Overview · MedAI" },
      { name: "description", content: "SuperAdmin network overview — every hospital in the MedAI group." },
      { property: "og:title", content: "Network Overview · MedAI" },
      { property: "og:description", content: "SuperAdmin network overview." },
    ],
  }),
  component: SuperDash,
});

function SuperDash() {
  const totalBeds  = hospitals.reduce((s, h) => s + h.beds, 0);
  const avgOcc     = Math.round(hospitals.reduce((s, h) => s + h.occupancy, 0) / hospitals.length);
  const totalRev   = hospitals.reduce((s, h) => s + h.revenue, 0);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label="Facilities"      value={hospitals.length}          icon={Building2} />
        <KpiCard label="Beds (network)"  value={totalBeds}                  icon={Users} />
        <KpiCard label="Avg Occupancy"   value={`${avgOcc}%`}  delta={2.4}  icon={Activity} accent="success" />
        <KpiCard label="MTD Revenue"     value={currency(totalRev * 1e7)}   icon={IndianRupee} accent="primary" />
      </div>

      <div className="panel p-5">
        <h2 className="text-sm font-semibold">Group Admissions Trend</h2>
        <p className="label-micro mb-3">14-day rolling · all facilities</p>
        <div className="h-64">
          <ResponsiveContainer>
            <AreaChart data={patientTrend} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="sn" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.7} />
                  <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="oklch(1 0 0 / 5%)" />
              <XAxis dataKey="day" tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="admissions" stroke="var(--color-primary)" fill="url(#sn)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="panel overflow-hidden">
        <div className="p-4 border-b border-border/60">
          <h2 className="text-sm font-semibold">Facilities</h2>
          <p className="label-micro">Ranked by occupancy</p>
        </div>
        <table className="w-full text-[13px]">
          <thead>
            <tr className="text-left label-micro border-b border-border/70">
              <th className="px-4 py-3">Facility</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">Beds</th>
              <th className="px-4 py-3">Occupancy</th>
              <th className="px-4 py-3">MTD Revenue (Cr)</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {[...hospitals].sort((a,b)=>b.occupancy-a.occupancy).map(h => (
              <tr key={h.id} className="hover:bg-surface-elevated/50 transition">
                <td className="px-4 py-3 font-medium">{h.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{h.city}</td>
                <td className="px-4 py-3 tabular">{h.beds}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-24 rounded-full bg-surface-elevated overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-primary to-primary-glow" style={{ width: `${h.occupancy}%` }} />
                    </div>
                    <span className="tabular text-[12px] w-9">{h.occupancy}%</span>
                  </div>
                </td>
                <td className="px-4 py-3 tabular text-primary">₹{h.revenue.toFixed(1)}</td>
                <td className="px-4 py-3">
                  <span className={`text-[10.5px] px-2 py-0.5 rounded border font-medium ${
                    h.status === "Active" ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30" : "bg-amber-500/15 text-amber-300 border-amber-500/30"
                  }`}>
                    {h.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
