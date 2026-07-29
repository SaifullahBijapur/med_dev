import { createFileRoute } from "@tanstack/react-router";
import { hospitals } from "@/lib/mock-data";
import { Building2, MapPin } from "lucide-react";

export const Route = createFileRoute("/_app/superadmin/hospitals")({
  head: () => ({
    meta: [
      { title: "Hospital Network · MedAI" },
      { name: "description", content: "All facilities in the MedAI group at a glance." },
      { property: "og:title", content: "Hospital Network · MedAI" },
      { property: "og:description", content: "All facilities in the MedAI group at a glance." },
    ],
  }),
  component: HospitalsPage,
});

function HospitalsPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {hospitals.map(h => (
        <div key={h.id} className="panel p-5 hover:border-primary/40 transition">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-md bg-primary/10 border border-primary/30 text-primary flex items-center justify-center">
              <Building2 className="h-4.5 w-4.5" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold">{h.name}</h3>
              <p className="text-[12px] text-muted-foreground flex items-center gap-1"><MapPin className="h-3 w-3" />{h.city}</p>
            </div>
            <span className={`text-[10px] px-2 py-0.5 rounded border font-medium ${
              h.status === "Active" ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30" : "bg-amber-500/15 text-amber-300 border-amber-500/30"
            }`}>{h.status}</span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 pt-4 border-t border-border/60 text-center">
            <div><div className="text-[15px] font-semibold tabular">{h.beds}</div><div className="label-micro text-[9.5px]">Beds</div></div>
            <div><div className="text-[15px] font-semibold tabular text-primary">{h.occupancy}%</div><div className="label-micro text-[9.5px]">Occupancy</div></div>
            <div><div className="text-[15px] font-semibold tabular text-emerald-300">₹{h.revenue}Cr</div><div className="label-micro text-[9.5px]">MTD</div></div>
          </div>
        </div>
      ))}
    </div>
  );
}
