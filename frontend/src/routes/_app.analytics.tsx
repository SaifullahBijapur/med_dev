import { createFileRoute } from "@tanstack/react-router";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, PieChart, Pie, Cell, Legend } from "recharts";
import { patientTrend, revenueSeries, departmentLoad, currency, kpis } from "@/lib/mock-data";

export const Route = createFileRoute("/_app/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics · MedAI" },
      { name: "description", content: "Patient trends, revenue forecast, department performance and emergency statistics." },
      { property: "og:title", content: "Analytics · MedAI" },
      { property: "og:description", content: "Patient trends, revenue forecast, department performance." },
    ],
  }),
  component: AnalyticsPage,
});

const PIE_COLORS = ["var(--color-primary)", "oklch(0.74 0.16 155)", "oklch(0.80 0.16 75)", "oklch(0.68 0.19 22)", "oklch(0.72 0.14 300)", "oklch(0.87 0.10 210)"];

function AnalyticsPage() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Metric label="MTD Revenue" value={currency(kpis.revenue)} accent="primary" />
        <Metric label="Total Admissions (14d)" value={patientTrend.reduce((s,d)=>s+d.admissions,0)} />
        <Metric label="Avg Wait (min)" value={kpis.avgWait} accent="warning" />
        <Metric label="Occupancy" value={`${kpis.bedOccupancy}%`} accent="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="panel p-5 lg:col-span-2">
          <h2 className="text-sm font-semibold">Patient Trend Forecast</h2>
          <p className="label-micro mb-3">14-day admissions vs discharges · projected</p>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={patientTrend} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="ad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.7} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="ds" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.74 0.16 155)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="oklch(0.74 0.16 155)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="oklch(1 0 0 / 5%)" />
                <XAxis dataKey="day" tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                <Area type="monotone" dataKey="admissions" stroke="var(--color-primary)" fill="url(#ad)" strokeWidth={2} />
                <Area type="monotone" dataKey="discharges" stroke="oklch(0.74 0.16 155)" fill="url(#ds)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel p-5">
          <h2 className="text-sm font-semibold">Department Load</h2>
          <p className="label-micro mb-3">Current utilization</p>
          <div className="h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={departmentLoad} innerRadius={45} outerRadius={80} paddingAngle={3} dataKey="value" nameKey="name">
                  {departmentLoad.map((_,i)=>(<Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} stroke="var(--color-background)" />))}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11, color: "var(--color-muted-foreground)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="panel p-5">
        <h2 className="text-sm font-semibold">Revenue vs Expenses</h2>
        <p className="label-micro mb-3">Trailing 12 months · in lakhs (₹)</p>
        <div className="h-72">
          <ResponsiveContainer>
            <BarChart data={revenueSeries} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="oklch(1 0 0 / 5%)" />
              <XAxis dataKey="month" tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: "oklch(1 0 0 / 3%)" }} contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11, color: "var(--color-muted-foreground)" }} />
              <Bar dataKey="revenue" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" fill="oklch(0.68 0.19 22)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value, accent }: { label: string; value: string | number; accent?: "primary" | "success" | "warning" }) {
  const color = accent === "primary" ? "text-primary" : accent === "success" ? "text-emerald-300" : accent === "warning" ? "text-amber-300" : "";
  return (
    <div className="panel p-4">
      <div className="label-micro">{label}</div>
      <div className={`text-2xl font-semibold tabular mt-1 ${color}`}>{value}</div>
    </div>
  );
}
