import { createFileRoute } from "@tanstack/react-router";
import { Star, Stethoscope } from "lucide-react";
import { doctors } from "@/lib/mock-data";

export const Route = createFileRoute("/_app/doctors")({
  head: () => ({
    meta: [
      { title: "Doctors · MedAI" },
      { name: "description", content: "Medical staff directory, specialties, current load and availability." },
      { property: "og:title", content: "Doctors · MedAI" },
      { property: "og:description", content: "Medical staff directory, specialties, current load and availability." },
    ],
  }),
  component: DoctorsPage,
});

function DoctorsPage() {
  const onDuty = doctors.filter(d => d.onDuty).length;
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Staff" value={doctors.length} />
        <StatCard label="On Duty" value={onDuty} accent="success" />
        <StatCard label="Specialties" value={new Set(doctors.map(d => d.specialty)).size} />
        <StatCard label="Avg Rating" value={(doctors.reduce((s,d)=>s+d.rating,0)/doctors.length).toFixed(2)} accent="primary" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {doctors.map(d => (
          <div key={d.id} className="panel p-5 hover:border-primary/40 transition">
            <div className="flex items-start gap-3">
              <div className="h-11 w-11 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center text-primary-foreground font-semibold text-sm">
                {d.avatarInitials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold truncate">{d.name}</h3>
                  <span className={`shrink-0 h-2 w-2 rounded-full mt-1.5 ${d.onDuty ? "bg-emerald-400 shadow-[0_0_6px_theme(colors.emerald.400)]" : "bg-muted-foreground"}`} />
                </div>
                <p className="text-[12px] text-primary flex items-center gap-1"><Stethoscope className="h-3 w-3" />{d.specialty}</p>
                <p className="text-[11px] text-muted-foreground">{d.department}</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border/60 grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-[15px] font-semibold tabular">{d.patients}</div>
                <div className="label-micro text-[9.5px]">Patients</div>
              </div>
              <div>
                <div className="text-[15px] font-semibold tabular flex items-center justify-center gap-0.5">
                  {d.rating} <Star className="h-3 w-3 fill-amber-300 text-amber-300" />
                </div>
                <div className="label-micro text-[9.5px]">Rating</div>
              </div>
              <div>
                <div className={`text-[13px] font-semibold ${d.onDuty ? "text-emerald-300" : "text-muted-foreground"}`}>
                  {d.onDuty ? "On Duty" : "Off"}
                </div>
                <div className="label-micro text-[9.5px]">Status</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatCard({ label, value, accent }: { label: string; value: string | number; accent?: "primary" | "success" }) {
  return (
    <div className="panel p-4">
      <div className="label-micro">{label}</div>
      <div className={`text-2xl font-semibold tabular mt-1 ${accent === "success" ? "text-emerald-300" : accent === "primary" ? "text-primary" : ""}`}>{value}</div>
    </div>
  );
}
