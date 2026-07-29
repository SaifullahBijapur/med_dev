import { createFileRoute } from "@tanstack/react-router";
import {
  Users, Activity, BedDouble, AlertTriangle, TrendingUp,
} from "lucide-react";
import {
  LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar, PieChart, Pie, Cell, RadialBarChart, RadialBar,
} from "recharts";
import { KpiCard } from "@/components/ui/kpi-card";
import {
  kpis, patientTrend, departmentLoad, appointments, patients, aiInsights, currency,
} from "@/lib/mock-data";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard · MedAI" },
      { name: "description", content: "Real-time hospital operations at a glance — patients, beds, emergency load, admissions and AI-flagged risks." },
      { property: "og:title", content: "Dashboard · MedAI" },
      { property: "og:description", content: "Real-time hospital operations at a glance." },
    ],
  }),
  component: DashboardPage,
});

const SEVERITY: Record<string, string> = {
  danger:  "border-l-rose-400 bg-rose-500/5    text-rose-200",
  warning: "border-l-amber-400 bg-amber-500/5  text-amber-200",
  success: "border-l-emerald-400 bg-emerald-500/5 text-emerald-200",
  info:    "border-l-primary   bg-primary/5     text-primary",
};

function DashboardPage() {
  const upcoming = appointments.filter(a => a.status === "Scheduled").slice(0, 6);
  const recent = patients.slice(0, 6);
  const occupancyData = [{ name: "Occupancy", value: kpis.bedOccupancy, fill: "var(--color-primary)" }];

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
        <KpiCard label="Active Patients"  value={kpis.activePatients}  delta={kpis.activePatientsDelta}  hint="vs last week" icon={Users}       accent="primary" />
        <KpiCard label="Admissions Today" value={kpis.admissionsToday} delta={kpis.admissionsDelta}       hint="vs yesterday" icon={Activity}    accent="success" />
        <KpiCard label="Emergency Queue"  value={kpis.emergencyQueue}  delta={kpis.emergencyDelta}        hint="live"         icon={AlertTriangle} accent="danger" />
        <KpiCard label="Bed Occupancy"    value={`${kpis.bedOccupancy}%`} delta={kpis.bedOccupancyDelta}  hint="all wards"    icon={BedDouble}   accent="warning" />
        <KpiCard label="MTD Revenue"      value={currency(kpis.revenue)}  hint="operational"              icon={TrendingUp}  accent="primary" />
      </div>

      {/* Row 2: patient activity + department load */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="panel p-5 lg:col-span-2">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold tracking-tight">Patient Activity</h2>
              <p className="text-[11px] label-micro mt-0.5">Admissions vs discharges · 14 days</p>
            </div>
            <div className="flex gap-3 text-[11px]">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" /> Admissions
              </span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-emerald-400" /> Discharges
              </span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={patientTrend} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="admG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="oklch(1 0 0 / 5%)" />
                <XAxis dataKey="day" tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                <Line type="monotone" dataKey="admissions" stroke="var(--color-primary)" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                <Line type="monotone" dataKey="discharges" stroke="oklch(0.74 0.16 155)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel p-5 flex flex-col">
          <div className="mb-2">
            <h2 className="text-sm font-semibold tracking-tight">Bed Occupancy</h2>
            <p className="text-[11px] label-micro mt-0.5">Live · all wards</p>
          </div>
          <div className="relative flex-1 flex items-center justify-center">
            <div className="h-44 w-44">
              <ResponsiveContainer>
                <RadialBarChart innerRadius="72%" outerRadius="100%" data={occupancyData} startAngle={90} endAngle={-270}>
                  <RadialBar background={{ fill: "oklch(1 0 0 / 6%)" }} dataKey="value" cornerRadius={12} />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-3xl font-semibold tabular">{kpis.bedOccupancy}%</div>
              <div className="text-[10px] label-micro">Occupied</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-border/60 mt-2 text-center">
            <div><div className="text-sm tabular font-semibold text-primary">344</div><div className="text-[10px] label-micro">Occupied</div></div>
            <div><div className="text-sm tabular font-semibold text-emerald-300">52</div><div className="text-[10px] label-micro">Free</div></div>
            <div><div className="text-sm tabular font-semibold text-amber-300">24</div><div className="text-[10px] label-micro">Cleaning</div></div>
          </div>
        </div>
      </div>

      {/* Row 3: department load + AI insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="panel p-5 lg:col-span-2">
          <div className="mb-4">
            <h2 className="text-sm font-semibold tracking-tight">Department Load</h2>
            <p className="text-[11px] label-micro mt-0.5">Current utilization · %</p>
          </div>
          <div className="h-56">
            <ResponsiveContainer>
              <BarChart data={departmentLoad} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="oklch(1 0 0 / 5%)" />
                <XAxis dataKey="name" tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: "oklch(1 0 0 / 4%)" }} contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="value" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-sm font-semibold tracking-tight">AI Insights</h2>
              <p className="text-[11px] label-micro mt-0.5">Clinical copilot · today</p>
            </div>
            <span className="text-[10px] rounded-full bg-primary/15 text-primary px-2 py-0.5 font-medium">LIVE</span>
          </div>
          <ul className="space-y-2">
            {aiInsights.map(i => (
              <li key={i.title} className={`rounded-md border-l-2 px-3 py-2 text-[12px] ${SEVERITY[i.severity]}`}>
                <div className="font-medium text-foreground text-[12.5px]">{i.title}</div>
                <div className="text-muted-foreground mt-0.5 leading-snug">{i.detail}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Row 4: appointments + recent patients */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="panel p-5">
          <div className="mb-3">
            <h2 className="text-sm font-semibold tracking-tight">Upcoming Appointments</h2>
            <p className="text-[11px] label-micro mt-0.5">Next 6 in queue</p>
          </div>
          <div className="divide-y divide-border/60 -mx-2">
            {upcoming.map(a => (
              <div key={a.id} className="flex items-center gap-3 px-2 py-2.5">
                <div className="text-[11px] tabular w-14 text-primary font-medium">{a.time}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-medium truncate">{a.patient}</div>
                  <div className="text-[11px] text-muted-foreground truncate">{a.doctor} · {a.department}</div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-primary/10 text-primary font-medium">
                  {a.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel p-5">
          <div className="mb-3">
            <h2 className="text-sm font-semibold tracking-tight">Recent Patients</h2>
            <p className="text-[11px] label-micro mt-0.5">Latest admissions</p>
          </div>
          <div className="divide-y divide-border/60 -mx-2">
            {recent.map(p => (
              <div key={p.id} className="flex items-center gap-3 px-2 py-2.5">
                <div className="h-8 w-8 rounded-full bg-surface-elevated border border-border/60 flex items-center justify-center text-[11px] font-medium text-primary">
                  {p.name.split(" ").map(n=>n[0]).slice(0,2).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-medium truncate">{p.name}</div>
                  <div className="text-[11px] text-muted-foreground truncate">{p.condition} · {p.ward}</div>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${
                  p.status === "Critical" ? "bg-rose-500/15 text-rose-300" :
                  p.status === "Observation" ? "bg-amber-500/15 text-amber-300" :
                  p.status === "Discharged" ? "bg-muted text-muted-foreground" :
                  "bg-emerald-500/15 text-emerald-300"
                }`}>
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
