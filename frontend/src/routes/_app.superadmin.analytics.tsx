import { createFileRoute } from "@tanstack/react-router";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";
import { hospitals } from "@/lib/mock-data";

export const Route = createFileRoute("/_app/superadmin/analytics")({
  head: () => ({
    meta: [
      { title: "Global Analytics · MedAI" },
      { name: "description", content: "Cross-facility performance across the MedAI group." },
      { property: "og:title", content: "Global Analytics · MedAI" },
      { property: "og:description", content: "Cross-facility performance across the group." },
    ],
  }),
  component: GlobalAnalytics,
});

function GlobalAnalytics() {
  const data = hospitals.map(h => ({ name: h.name.replace("MedAI ",""), occupancy: h.occupancy, revenue: h.revenue }));

  return (
    <div className="space-y-5">
      <div className="panel p-5">
        <h2 className="text-sm font-semibold">Occupancy by Facility</h2>
        <p className="label-micro mb-3">Current, % of capacity</p>
        <div className="h-72">
          <ResponsiveContainer>
            <BarChart data={data} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="oklch(1 0 0 / 5%)" />
              <XAxis dataKey="name" tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: "oklch(1 0 0 / 3%)" }} contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="occupancy" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="panel p-5">
        <h2 className="text-sm font-semibold">Revenue by Facility</h2>
        <p className="label-micro mb-3">MTD · in crores (₹)</p>
        <div className="h-72">
          <ResponsiveContainer>
            <BarChart data={data} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="oklch(1 0 0 / 5%)" />
              <XAxis dataKey="name" tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: "oklch(1 0 0 / 3%)" }} contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11, color: "var(--color-muted-foreground)" }} />
              <Bar dataKey="revenue" fill="oklch(0.74 0.16 155)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
