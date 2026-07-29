import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plus, Search, Filter } from "lucide-react";
import { patients, type Patient } from "@/lib/mock-data";

export const Route = createFileRoute("/_app/patients")({
  head: () => ({
    meta: [
      { title: "Patients · MedAI" },
      { name: "description", content: "Full patient roster with condition, ward, doctor and status." },
      { property: "og:title", content: "Patients · MedAI" },
      { property: "og:description", content: "Full patient roster with condition, ward, doctor and status." },
    ],
  }),
  component: PatientsPage,
});

const statusStyles: Record<Patient["status"], string> = {
  Critical:    "bg-rose-500/15 text-rose-300 border-rose-500/30",
  Observation: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Stable:      "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  Discharged:  "bg-muted text-muted-foreground border-border",
};

function PatientsPage() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"All" | Patient["status"]>("All");

  const rows = useMemo(() => {
    return patients.filter(p =>
      (status === "All" || p.status === status) &&
      (q === "" || p.name.toLowerCase().includes(q.toLowerCase()) || p.id.toLowerCase().includes(q.toLowerCase()))
    );
  }, [q, status]);

  return (
    <div className="space-y-5">
      <div className="panel p-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 flex-1 min-w-64 max-w-md rounded-md border border-border/70 bg-surface/60 px-3 py-2 focus-within:border-primary/60">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search by name or ID…"
            className="flex-1 bg-transparent outline-none text-[13px] placeholder:text-muted-foreground"
          />
        </div>
        <div className="flex items-center gap-1 text-[12px]">
          <Filter className="h-3.5 w-3.5 text-muted-foreground mr-1" />
          {(["All","Critical","Observation","Stable","Discharged"] as const).map(s => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`px-2.5 py-1 rounded-md border transition ${
                status === s ? "bg-primary/15 text-primary border-primary/40" : "border-border/60 text-muted-foreground hover:text-foreground"
              }`}
            >{s}</button>
          ))}
        </div>
        <button className="ml-auto inline-flex items-center gap-1.5 rounded-md bg-primary text-primary-foreground text-[12.5px] font-medium px-3 py-2 hover:bg-primary/90 transition shadow-lg shadow-primary/20">
          <Plus className="h-3.5 w-3.5" /> New Patient
        </button>
      </div>

      <div className="panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="text-left label-micro border-b border-border/70">
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Patient</th>
                <th className="px-4 py-3">Age</th>
                <th className="px-4 py-3">Blood</th>
                <th className="px-4 py-3">Ward</th>
                <th className="px-4 py-3">Doctor</th>
                <th className="px-4 py-3">Condition</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {rows.map(p => (
                <tr key={p.id} className="hover:bg-surface-elevated/50 transition">
                  <td className="px-4 py-3 tabular text-muted-foreground">{p.id}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded-full bg-surface-elevated border border-border/60 flex items-center justify-center text-[10px] font-medium text-primary">
                        {p.name.split(" ").map(n=>n[0]).slice(0,2).join("")}
                      </div>
                      <span className="font-medium">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 tabular">{p.age} {p.gender}</td>
                  <td className="px-4 py-3 tabular text-primary">{p.bloodGroup}</td>
                  <td className="px-4 py-3">{p.ward}</td>
                  <td className="px-4 py-3 text-muted-foreground">{p.doctor}</td>
                  <td className="px-4 py-3 text-muted-foreground">{p.condition}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[10.5px] px-2 py-0.5 rounded border font-medium ${statusStyles[p.status]}`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={8} className="text-center py-10 text-muted-foreground text-sm">No patients match your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
